/**
 * LIVE ASCII BOTANICAL LENS - PROCEDURAL COLOSSAL BLOOMS & RETRO CADENCE
 * ----------------------------------------------------------------------------
 * - High resolution: 8.5px fine monospace micro-glyphs
 * - Procedural flowers: polar trigonometric curves, unique petal shapes and seeds
 * - 3x bigger crossing flowers & EXTRA HUGE colossal click mandalas
 * - Deliberate timelapse growth: unfolds ring-by-ring over 15-22 seconds
 * - Dense overlapping character sampling for rich, woven ASCII tapestry textures
 * - Native unthrottled framerate: max available refresh rate for silky-smooth motion
 * - Clean interaction: NO cursor warp, zero blur, subtle optical glass curvature
 */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // RICH MULTI-TONE COLOR PALETTES
  // --------------------------------------------------------------------------
  const PALETTES = {
    sakura: {
      name: 'Sakura Blossom',
      bg: '#040508',
      stems: [
        '#0f2412', '#1b4332', '#245a3f', '#2d6a4f', '#40916c',
        '#52b788', '#74c69d', '#95d5b2', '#b7e4c7', '#d8f3dc'
      ],
      leaves: [
        '#ecfccb', '#d9f99d', '#bef264', '#86efac',
        '#4ade80', '#22c55e', '#16a34a', '#15803d', '#14532d'
      ],
      flowerThemes: [
        // 1. Classic Sakura Rose & Peony
        {
          name: 'Classic Sakura',
          core: '#b91c1c', stamen: '#f59e0b', pollen: '#fef08a', throat: '#db2777',
          inner: '#fce7f3', mid: '#f472b6', outer: '#ec4899', halo: '#fff1f2', margin: '#be185d'
        },
        // 2. Coral & Apricot Blossom
        {
          name: 'Coral Dawn',
          core: '#9a3412', stamen: '#facc15', pollen: '#fef9c3', throat: '#ea580c',
          inner: '#fed7aa', mid: '#fb7185', outer: '#f43f5e', halo: '#ffedd5', margin: '#e11d48'
        },
        // 3. Moonlit Lavender & Wisteria
        {
          name: 'Wisteria Lavender',
          core: '#581c87', stamen: '#fde047', pollen: '#fef08a', throat: '#7e22ce',
          inner: '#f3e8ff', mid: '#c084fc', outer: '#a855f7', halo: '#faf5ff', margin: '#6b21a8'
        },
        // 4. Imperial Crimson & Ruby Garnet
        {
          name: 'Imperial Crimson',
          core: '#4c0519', stamen: '#fbbf24', pollen: '#fef3c7', throat: '#9f1239',
          inner: '#fda4af', mid: '#e11d48', outer: '#881337', halo: '#fecdd3', margin: '#500724'
        },
        // 5. White Camellia Pearl
        {
          name: 'White Camellia',
          core: '#78350f', stamen: '#f59e0b', pollen: '#fef08a', throat: '#fbcfe8',
          inner: '#ffffff', mid: '#fdf2f8', outer: '#fce7f3', halo: '#ffffff', margin: '#f472b6'
        },
        // 6. Twilight Orchid
        {
          name: 'Twilight Orchid',
          core: '#3b0764', stamen: '#06b6d4', pollen: '#a5f3fc', throat: '#701a75',
          inner: '#f5d0fe', mid: '#d946ef', outer: '#86198f', halo: '#fae8ff', margin: '#4a044e'
        },
        // 7. Honey Peach Sherbet
        {
          name: 'Honey Peach',
          core: '#7c2d12', stamen: '#fbbf24', pollen: '#fef08a', throat: '#c2410c',
          inner: '#ffedd5', mid: '#fb923c', outer: '#ea580c', halo: '#fff7ed', margin: '#9a3412'
        },
        // 8. Scarlet Vermilion
        {
          name: 'Scarlet Vermilion',
          core: '#7f1d1d', stamen: '#f59e0b', pollen: '#fde68a', throat: '#b91c1c',
          inner: '#fecaca', mid: '#dc2626', outer: '#991b1b', halo: '#fed7aa', margin: '#450a0a'
        },
        // 9. Contradictory Jade & Mint Bloom
        {
          name: 'Jade Mint Blossom',
          core: '#064e3b', stamen: '#00f5d4', pollen: '#fce7f3', throat: '#059669',
          inner: '#a7f3d0', mid: '#34d399', outer: '#00f5d4', halo: '#ecfdf5', margin: '#022c22'
        }
      ],
      accentSecondary: '#00f5d4',
      ripple: '#f472b6'
    },
    cyber: {
      name: 'Cyber Neon',
      bg: '#030408',
      stems: [
        '#081729', '#0369a1', '#0284c7', '#0ea5e9', '#38bdf8',
        '#7dd3fc', '#a5f3fc', '#cffafe', '#e0f2fe'
      ],
      leaves: [
        '#cffafe', '#a5f3fc', '#67e8f9', '#22d3ee',
        '#06b6d4', '#0891b2', '#0e7490'
      ],
      flowerThemes: [
        // 1. Neon Magenta & Cyan
        {
          name: 'Neon Magenta',
          core: '#4a044e', stamen: '#00ffff', pollen: '#ffffff', throat: '#d946ef',
          inner: '#f5d0fe', mid: '#ff007f', outer: '#c026d3', halo: '#00ffff', margin: '#701a75'
        },
        // 2. Electric Violet & Sky Blue
        {
          name: 'Electric Violet',
          core: '#2e1065', stamen: '#38bdf8', pollen: '#e0f2fe', throat: '#6366f1',
          inner: '#ddd6fe', mid: '#a855f7', outer: '#7c3aed', halo: '#38bdf8', margin: '#4c1d95'
        },
        // 3. Cyber Teal & Hot Pink
        {
          name: 'Cyber Teal',
          core: '#083344', stamen: '#ff007f', pollen: '#fce7f3', throat: '#0891b2',
          inner: '#cffafe', mid: '#06b6d4', outer: '#0e7490', halo: '#ff007f', margin: '#164e63'
        },
        // 4. Toxic Lime & Ultraviolet
        {
          name: 'Toxic Lime',
          core: '#3b0764', stamen: '#a3e635', pollen: '#facc15', throat: '#7e22ce',
          inner: '#d9f99d', mid: '#84cc16', outer: '#4d7c0f', halo: '#c084fc', margin: '#1a2e05'
        },
        // 5. Solar Amber & Laser Rose
        {
          name: 'Solar Amber',
          core: '#450a0a', stamen: '#fde047', pollen: '#ffffff', throat: '#e11d48',
          inner: '#fef08a', mid: '#f59e0b', outer: '#e11d48', halo: '#ffffff', margin: '#881337'
        },
        // 6. Prism Glitch White
        {
          name: 'Prism Glitch',
          core: '#0f172a', stamen: '#00ffff', pollen: '#ff007f', throat: '#64748b',
          inner: '#ffffff', mid: '#cbd5e1', outer: '#94a3b8', halo: '#00ffff', margin: '#334155'
        },
        // 7. Contradictory Solar Amber Overdrive
        {
          name: 'Solar Overdrive',
          core: '#451a03', stamen: '#00ffff', pollen: '#ffffff', throat: '#d97706',
          inner: '#fef08a', mid: '#ffbe0b', outer: '#facc15', halo: '#ff007f', margin: '#78350f'
        }
      ],
      accentSecondary: '#ffbe0b',
      ripple: '#00ffff'
    },
    matrix: {
      name: 'Matrix Garden',
      bg: '#020402',
      stems: [
        '#052e16', '#0d4220', '#14532d', '#166534', '#15803d',
        '#22c55e', '#4ade80', '#86efac', '#bbf7d0'
      ],
      leaves: [
        '#dcfce7', '#bbf7d0', '#86efac', '#4ade80',
        '#22c55e', '#16a34a', '#15803d'
      ],
      flowerThemes: [
        // 1. Emerald Phosphor & Mint
        {
          name: 'Emerald Phosphor',
          core: '#022c22', stamen: '#facc15', pollen: '#fef08a', throat: '#065f46',
          inner: '#a7f3d0', mid: '#10b981', outer: '#047857', halo: '#ecfdf5', margin: '#064e3b'
        },
        // 2. Jade & Golden Lime
        {
          name: 'Jade Lime',
          core: '#14532d', stamen: '#ffff00', pollen: '#ffffff', throat: '#166534',
          inner: '#bbf7d0', mid: '#22c55e', outer: '#15803d', halo: '#dcfce7', margin: '#052e16'
        },
        // 3. Acid Spring & Dark Forest
        {
          name: 'Acid Spring',
          core: '#052e16', stamen: '#bef264', pollen: '#f7fee7', throat: '#15803d',
          inner: '#d9f99d', mid: '#4ade80', outer: '#166534', halo: '#ffffff', margin: '#0f381e'
        },
        // 4. Cyan-Green Biome
        {
          name: 'Cyan Biome',
          core: '#042f2e', stamen: '#2dd4bf', pollen: '#ccfbf1', throat: '#0f766e',
          inner: '#99f6e4', mid: '#14b8a6', outer: '#0d9488', halo: '#f0fdfa', margin: '#134e4a'
        },
        // 5. Golden Moss
        {
          name: 'Golden Moss',
          core: '#3f2c00', stamen: '#fde047', pollen: '#fef9c3', throat: '#65a30d',
          inner: '#fef08a', mid: '#84cc16', outer: '#4d7c0f', halo: '#fef9c3', margin: '#365314'
        },
        // 6. Contradictory Crimson Glitch
        {
          name: 'Crimson Glitch',
          core: '#4c0519', stamen: '#22c55e', pollen: '#dcfce7', throat: '#dc2626',
          inner: '#fecdd3', mid: '#ff0055', outer: '#e11d48', halo: '#fef2f2', margin: '#881337'
        }
      ],
      accentSecondary: '#ff0055',
      ripple: '#22c55e'
    },
    lotus: {
      name: 'Midnight Lotus',
      bg: '#03050d',
      stems: [
        '#0f172a', '#1e3a8a', '#1e40af', '#2563eb', '#3b82f6',
        '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'
      ],
      leaves: [
        '#e0f2fe', '#bae6fd', '#7dd3fc', '#38bdf8',
        '#0284c7', '#0369a1', '#075985'
      ],
      flowerThemes: [
        // 1. Midnight Indigo & Lavender
        {
          name: 'Midnight Indigo',
          core: '#1e1b4b', stamen: '#fbbf24', pollen: '#fef08a', throat: '#3730a3',
          inner: '#e0e7ff', mid: '#6366f1', outer: '#4338ca', halo: '#eef2ff', margin: '#312e81'
        },
        // 2. Violet Lotus & Iris
        {
          name: 'Violet Lotus',
          core: '#3b0764', stamen: '#fde047', pollen: '#ffffff', throat: '#6b21a8',
          inner: '#ede9fe', mid: '#8b5cf6', outer: '#5b21b6', halo: '#f5f3ff', margin: '#2e1065'
        },
        // 3. Deep Cerulean Waterlily
        {
          name: 'Cerulean Waterlily',
          core: '#0c4a6e', stamen: '#f59e0b', pollen: '#fef08a', throat: '#0369a1',
          inner: '#bae6fd', mid: '#0284c7', outer: '#075985', halo: '#f0f9ff', margin: '#082f49'
        },
        // 4. Twilight Rose Lotus
        {
          name: 'Twilight Rose',
          core: '#4c0519', stamen: '#fde047', pollen: '#fef9c3', throat: '#831843',
          inner: '#fce7f3', mid: '#db2777', outer: '#4338ca', halo: '#ffffff', margin: '#500724'
        },
        // 5. Moonlit Opal Lotus
        {
          name: 'Moonlit Opal',
          core: '#172554', stamen: '#38bdf8', pollen: '#e0f2fe', throat: '#1e40af',
          inner: '#ffffff', mid: '#93c5fd', outer: '#3b82f6', halo: '#ffffff', margin: '#1d4ed8'
        },
        // 6. Contradictory Solar Saffron Lotus
        {
          name: 'Solar Saffron Lotus',
          core: '#451a03', stamen: '#38bdf8', pollen: '#e0f2fe', throat: '#b45309',
          inner: '#fef3c7', mid: '#fbbf24', outer: '#f59e0b', halo: '#fffbeb', margin: '#78350f'
        }
      ],
      accentSecondary: '#fbbf24',
      ripple: '#818cf8'
    },
    sunset: {
      name: 'Golden Sunset',
      bg: '#070406',
      stems: [
        '#2e0f02', '#451a03', '#78350f', '#92400e', '#b45309',
        '#d97706', '#f59e0b', '#fbbf24', '#fde68a'
      ],
      leaves: [
        '#fef3c7', '#fde68a', '#fcd34d', '#fbbf24',
        '#f59e0b', '#d97706', '#b45309'
      ],
      flowerThemes: [
        // 1. Tangerine & Scarlet
        {
          name: 'Tangerine Flame',
          core: '#450a0a', stamen: '#fde047', pollen: '#fef9c3', throat: '#991b1b',
          inner: '#fed7aa', mid: '#ea580c', outer: '#c2410c', halo: '#ffedd5', margin: '#7c2d12'
        },
        // 2. Honey Gold & Crimson
        {
          name: 'Honey Crimson',
          core: '#451a03', stamen: '#fbbf24', pollen: '#ffffff', throat: '#b45309',
          inner: '#fef3c7', mid: '#f59e0b', outer: '#e11d48', halo: '#fde68a', margin: '#881337'
        },
        // 3. Coral Sunset & Copper
        {
          name: 'Coral Copper',
          core: '#7c2d12', stamen: '#facc15', pollen: '#fef08a', throat: '#c2410c',
          inner: '#fecdd3', mid: '#f43f5e', outer: '#9f1239', halo: '#fff1f2', margin: '#4c0519'
        },
        // 4. Molten Amber & Burgundy
        {
          name: 'Molten Burgundy',
          core: '#3b0764', stamen: '#fde047', pollen: '#fef9c3', throat: '#831843',
          inner: '#fed7aa', mid: '#f97316', outer: '#701a75', halo: '#fef08a', margin: '#4a044e'
        },
        // 5. Desert Peach Bloom
        {
          name: 'Desert Peach',
          core: '#78350f', stamen: '#fbbf24', pollen: '#fef08a', throat: '#ea580c',
          inner: '#ffedd5', mid: '#fb923c', outer: '#db2777', halo: '#fff7ed', margin: '#9a3412'
        },
        // 6. Contradictory Arctic Cyan Mirage
        {
          name: 'Arctic Mirage',
          core: '#083344', stamen: '#f97316', pollen: '#ffedd5', throat: '#0891b2',
          inner: '#cffafe', mid: '#06b6d4', outer: '#00f0ff', halo: '#ecfeff', margin: '#164e63'
        }
      ],
      accentSecondary: '#00f0ff',
      ripple: '#f97316'
    },
    zen: {
      name: 'Zen Monochrome',
      bg: '#060709',
      stems: [
        '#0f172a', '#1e293b', '#334155', '#475569', '#64748b',
        '#94a3b8', '#cbd5e1', '#e2e8f0'
      ],
      leaves: [
        '#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1',
        '#94a3b8', '#64748b'
      ],
      flowerThemes: [
        // 1. Pure Pearl & Charcoal
        {
          name: 'Pearl Charcoal',
          core: '#09090b', stamen: '#e4e4e7', pollen: '#ffffff', throat: '#27272a',
          inner: '#fafafa', mid: '#d4d4d8', outer: '#71717a', halo: '#ffffff', margin: '#3f3f46'
        },
        // 2. Silver & Graphite
        {
          name: 'Silver Graphite',
          core: '#18181b', stamen: '#f4f4f5', pollen: '#ffffff', throat: '#3f3f46',
          inner: '#e4e4e7', mid: '#a1a1aa', outer: '#52525b', halo: '#ffffff', margin: '#27272a'
        },
        // 3. Bone White & Warm Slate
        {
          name: 'Bone White',
          core: '#1c1917', stamen: '#f5f5f4', pollen: '#ffffff', throat: '#44403c',
          inner: '#fafaf9', mid: '#d6d3d1', outer: '#78716c', halo: '#ffffff', margin: '#292524'
        },
        // 4. Ash Rose Monochrome
        {
          name: 'Ash Rose',
          core: '#1c1917', stamen: '#fbcfe8', pollen: '#ffffff', throat: '#44403c',
          inner: '#f5f5f4', mid: '#cbd5e1', outer: '#94a3b8', halo: '#fce7f3', margin: '#475569'
        },
        // 5. Contradictory Imperial Blood Vermilion
        {
          name: 'Imperial Vermilion',
          core: '#450a0a', stamen: '#ffffff', pollen: '#fafafa', throat: '#991b1b',
          inner: '#fecaca', mid: '#ef4444', outer: '#dc2626', halo: '#ffffff', margin: '#7f1d1d'
        }
      ],
      accentSecondary: '#dc2626',
      ripple: '#cbd5e1'
    },
    vaporwave: {
      name: 'Vaporwave 80s',
      bg: '#0a0614',
      stems: [
        '#134e4a', '#0f766e', '#0d9488', '#14b8a6', '#2dd4bf',
        '#5eead4', '#99f6e4', '#ccfbf1'
      ],
      leaves: [
        '#ccfbf1', '#99f6e4', '#5eead4', '#2dd4bf',
        '#14b8a6', '#0d9488', '#0f766e'
      ],
      flowerThemes: [
        {
          name: 'Neon Flamingo',
          core: '#4c0519', stamen: '#22d3ee', pollen: '#ffffff', throat: '#be123c',
          inner: '#fecdd3', mid: '#f43f5e', outer: '#e11d48', halo: '#ffe4e6', margin: '#9f1239'
        },
        {
          name: 'Synth Violet',
          core: '#2e1065', stamen: '#fde047', pollen: '#ffffff', throat: '#6d28d9',
          inner: '#ddd6fe', mid: '#8b5cf6', outer: '#7c3aed', halo: '#ede9fe', margin: '#4c1d95'
        },
        {
          name: 'Pastel Sunset',
          core: '#7c2d12', stamen: '#2dd4bf', pollen: '#fef08a', throat: '#c2410c',
          inner: '#fed7aa', mid: '#fb923c', outer: '#f43f5e', halo: '#ffedd5', margin: '#9a3412'
        },
        {
          name: 'Electric Cyan',
          core: '#083344', stamen: '#f472b6', pollen: '#fdf2f8', throat: '#0e7490',
          inner: '#cffafe', mid: '#22d3ee', outer: '#06b6d4', halo: '#ecfeff', margin: '#155e75'
        },
        // 5. Contradictory Toxic Chartreuse
        {
          name: 'Toxic Chartreuse',
          core: '#1a2e05', stamen: '#f472b6', pollen: '#fdf2f8', throat: '#4d7c0f',
          inner: '#ecfccb', mid: '#a3e635', outer: '#65a30d', halo: '#f7fee7', margin: '#365314'
        }
      ],
      accentSecondary: '#a3e635',
      ripple: '#22d3ee'
    },
    nebula: {
      name: 'Cosmic Nebula',
      bg: '#04020a',
      stems: [
        '#1e1b4b', '#312e81', '#3730a3', '#4338ca', '#6366f1',
        '#818cf8', '#a5b4fc', '#c7d2fe'
      ],
      leaves: [
        '#e9d5ff', '#d8b4fe', '#c084fc', '#a855f7',
        '#7e22ce', '#6b21a8', '#581c87'
      ],
      flowerThemes: [
        {
          name: 'Supernova Violet',
          core: '#1e1b4b', stamen: '#facc15', pollen: '#fef08a', throat: '#4c1d95',
          inner: '#f3e8ff', mid: '#a855f7', outer: '#7e22ce', halo: '#faf5ff', margin: '#581c87'
        },
        {
          name: 'Orion Magenta',
          core: '#500724', stamen: '#38bdf8', pollen: '#ffffff', throat: '#9d174d',
          inner: '#fbcfe8', mid: '#ec4899', outer: '#be185d', halo: '#fdf2f8', margin: '#831843'
        },
        {
          name: 'Stellar Indigo',
          core: '#0f172a', stamen: '#fde047', pollen: '#ffffff', throat: '#312e81',
          inner: '#e0e7ff', mid: '#6366f1', outer: '#4338ca', halo: '#eef2ff', margin: '#1e1b4b'
        },
        {
          name: 'Pulsar White',
          core: '#18181b', stamen: '#c084fc', pollen: '#facc15', throat: '#3f3f46',
          inner: '#ffffff', mid: '#e4e4e7', outer: '#a1a1aa', halo: '#ffffff', margin: '#27272a'
        },
        // 5. Contradictory Electric Sky Azure
        {
          name: 'Electric Azure',
          core: '#082f49', stamen: '#facc15', pollen: '#ffffff', throat: '#0284c7',
          inner: '#bae6fd', mid: '#38bdf8', outer: '#0ea5e9', halo: '#f0f9ff', margin: '#0c4a6e'
        }
      ],
      accentSecondary: '#38bdf8',
      ripple: '#a855f7'
    },
    emerald: {
      name: 'Enchanted Forest',
      bg: '#02120a',
      stems: [
        '#022c22', '#064e3b', '#065f46', '#047857', '#059669',
        '#10b981', '#34d399', '#6ee7b7'
      ],
      leaves: [
        '#ecfdf5', '#d1fae5', '#a7f3d0', '#6ee7b7',
        '#34d399', '#10b981', '#059669'
      ],
      flowerThemes: [
        {
          name: 'Forest Jade',
          core: '#022c22', stamen: '#f59e0b', pollen: '#fde68a', throat: '#064e3b',
          inner: '#d1fae5', mid: '#10b981', outer: '#047857', halo: '#ecfdf5', margin: '#022c22'
        },
        {
          name: 'Bioluminescent Moss',
          core: '#14532d', stamen: '#facc15', pollen: '#ffffff', throat: '#15803d',
          inner: '#dcfce7', mid: '#84cc16', outer: '#4d7c0f', halo: '#f7fee7', margin: '#1a2e05'
        },
        {
          name: 'Woodland Honeysuckle',
          core: '#451a03', stamen: '#fde047', pollen: '#fef9c3', throat: '#92400e',
          inner: '#fef3c7', mid: '#f59e0b', outer: '#b45309', halo: '#fef9c3', margin: '#78350f'
        },
        {
          name: 'Dewdrop Orchid',
          core: '#064e3b', stamen: '#38bdf8', pollen: '#ffffff', throat: '#059669',
          inner: '#ccfbf1', mid: '#2dd4bf', outer: '#0d9488', halo: '#f0fdfa', margin: '#115e59'
        },
        // 5. Contradictory Wild Rose Magenta
        {
          name: 'Wild Rose',
          core: '#4c0519', stamen: '#10b981', pollen: '#d1fae5', throat: '#be123c',
          inner: '#fecdd3', mid: '#f43f5e', outer: '#e11d48', halo: '#ffe4e6', margin: '#881337'
        }
      ],
      accentSecondary: '#f43f5e',
      ripple: '#10b981'
    },
    crimson: {
      name: 'Blood Moon',
      bg: '#060102',
      stems: [
        '#2e0404', '#450a0a', '#7f1d1d', '#991b1b', '#b91c1c',
        '#dc2626', '#ef4444', '#f87171'
      ],
      leaves: [
        '#e4e4e7', '#cbd5e1', '#94a3b8', '#64748b',
        '#475569', '#334155', '#1e293b'
      ],
      flowerThemes: [
        {
          name: 'Blood Rose',
          core: '#2e0404', stamen: '#fecdd3', pollen: '#ffffff', throat: '#7f1d1d',
          inner: '#fecdd3', mid: '#dc2626', outer: '#991b1b', halo: '#fff1f2', margin: '#450a0a'
        },
        {
          name: 'Black Dahlia',
          core: '#18181b', stamen: '#f97316', pollen: '#fde047', throat: '#4c0519',
          inner: '#f43f5e', mid: '#881337', outer: '#4c0519', halo: '#fda4af', margin: '#27272a'
        },
        {
          name: 'Velvet Scarlet',
          core: '#450a0a', stamen: '#ffffff', pollen: '#ffffff', throat: '#991b1b',
          inner: '#fee2e2', mid: '#ef4444', outer: '#b91c1c', halo: '#fef2f2', margin: '#7f1d1d'
        },
        {
          name: 'Obsidian Nightshade',
          core: '#1c1917', stamen: '#e11d48', pollen: '#fecdd3', throat: '#44403c',
          inner: '#e7e5e4', mid: '#a8a29e', outer: '#57534e', halo: '#ffffff', margin: '#292524'
        },
        // 5. Contradictory Electric Cyan Glitch
        {
          name: 'Glitch Cyan',
          core: '#083344', stamen: '#ef4444', pollen: '#fee2e2', throat: '#0891b2',
          inner: '#cffafe', mid: '#22d3ee', outer: '#00ffff', halo: '#ecfeff', margin: '#164e63'
        }
      ],
      accentSecondary: '#00ffff',
      ripple: '#dc2626'
    },
    amber: {
      name: 'Amber Phosphor CRT',
      bg: '#080500',
      stems: [
        '#451a03', '#78350f', '#92400e', '#b45309', '#d97706',
        '#f59e0b', '#fbbf24', '#fde68a'
      ],
      leaves: [
        '#fef3c7', '#fde68a', '#fcd34d', '#fbbf24',
        '#f59e0b', '#d97706', '#92400e'
      ],
      flowerThemes: [
        {
          name: 'Phosphor Amber',
          core: '#451a03', stamen: '#fde68a', pollen: '#ffffff', throat: '#78350f',
          inner: '#fef3c7', mid: '#f59e0b', outer: '#b45309', halo: '#fef9c3', margin: '#78350f'
        },
        {
          name: 'Molten Gold',
          core: '#713f12', stamen: '#ffffff', pollen: '#fef08a', throat: '#a16207',
          inner: '#fef08a', mid: '#eab308', outer: '#ca8a04', halo: '#fefce8', margin: '#854d0e'
        },
        {
          name: 'Warm Copper',
          core: '#431407', stamen: '#fcd34d', pollen: '#ffffff', throat: '#7c2d12',
          inner: '#ffedd5', mid: '#ea580c', outer: '#c2410c', halo: '#fff7ed', margin: '#9a3412'
        },
        // 4. Contradictory Glitch Ice Cyan
        {
          name: 'Ice Cyan CRT',
          core: '#082f49', stamen: '#f59e0b', pollen: '#fef3c7', throat: '#0284c7',
          inner: '#cffafe', mid: '#38bdf8', outer: '#00f0ff', halo: '#ecfeff', margin: '#0c4a6e'
        }
      ],
      accentSecondary: '#38bdf8',
      ripple: '#f59e0b'
    }
  };

  // --------------------------------------------------------------------------
  // ENGINE CONFIGURATION (HIGH RESOLUTION: 8.5px MONOSPACE)
  // --------------------------------------------------------------------------
  const state = {
    themeKey: 'sakura',
    theme: PALETTES.sakura,
    fontSize: 8.5,           // Fine micro-glyphs, high resolution!
    charW: 5.1,              // Computed dynamically
    charH: 10.0,
    glyphStyle: 'classic',
    flowerShapePreset: 'all',// 'all' | 'sakura' | 'daisy' | 'peony' | 'lotus' | 'sunburst' | 'camellia' | 'carnation' | 'orchid'
    maxFlowers: 5,           // Maximum simultaneous active flowers on screen (uncluttered & serene)
    enableLens: true,
    enableChroma: true,
    chromaIntensity: 1.20,   // Rich 120% default chroma (much stronger RGB dispersion)
    curvature: 0.05,         // Subtle 5% glass depth
    autoLensZoom: true,      // Automatically zoom in to compensate lens curvature and eliminate black borders
    lensZoom: 0.0,           // Extra manual zoom (0% default)
    enableAudioReact: true,  // Lively Wallpaper audio visualizer integration
    audioSensitivity: 1.0,   // 100% sensitivity
    enableSpectrum: true,    // Styled Botanical Audio Spectrum
    spectrumHeight: 240,     // Height in pixels (80px to 360px)
    enableGodRays: true,     // Volumetric celestial sunbeams
    godRaysIntensity: 0.50,  // Dynamic noticeable intensity
    enableFireflies: true,   // Bioluminescent ASCII fireflies
    fireflyCount: 22,        // 22 wandering fireflies
    trailPersistence: 28,    // Meadow persistence (28s default)
    enableFlowerGlow: true,
    flowerGlowIntensity: 0.70,
    glowNoiseIntensity: 0.75, // Frosted glass noise alteration intensity (0.0 to 2.0)
    noiseScale: 1.0,          // Frosted noise grain frequency/scale (-2.00 to 3.00)
    noiseRoughness: 1.0,      // Frosted noise scatter/roughness (0.10 to 2.50)
    noiseDetail: 3,           // Fractal harmonic octaves (1 to 5)
    noiseDistortion: 0.70,    // Caustic refraction warp (0.0 to 2.0)
    noiseAspect: 0.0,         // Anisotropic stretch (-1.0 fluted vert to +1.0 brushed horiz)
    noiseSpeed: 0.40,         // Shimmer drift speed (0.0 static to 2.0 rapid)
    enableCalendar: true,     // ASCII Gothic Calendar on Top Left
    calendarLeft: null,       // Custom X coordinate (null = top-left default)
    calendarTop: null,        // Custom Y coordinate (null = top-left default)
    enableGothicClock: true,  // Slender Gothic ASCII Clock on Top Right
    clockFontPreset: 'banner', // Clock ASCII font preset ('banner', 'gothic', 'cyber', 'digital', 'runic')
    enableHugeSpectrum: true, // Symmetrical High-Res Spectrum & Center Media Preview at Bottom
    allowWidgetDragging: false, // Drag widgets ONLY when explicitly enabled in settings
    enableWifiWidget: true,   // ASCII WiFi Status Widget
    enableBluetoothWidget: true, // ASCII Bluetooth Status Widget
    enableBatteryWidget: true, // ASCII Battery Status Widget
    enableStorageWidget: true, // Round ASCII Storage Status Widget
    enablePerfWidget: true,    // Gothic ASCII Performance Matrix Widget
    enableRegionFill: true,   // Box select & loop closure vine region filling
    enableWidgetBackgrounds: true, // Cyber-Gothic box-selection canvas frames for widgets
    widgetCurvatureCompensation: 1.0, // Optical curvature compensation factor (1.0 = exact math match towards center)
    clockLeft: null,          // Custom X coordinate (null = top-right default)
    clockTop: null,           // Custom Y coordinate (null = top-right default)
    spectrumLeft: null,       // Custom X coordinate (null = bottom-center default)
    spectrumTop: null,        // Custom Y coordinate (null = bottom-center default)
    wifiLeft: null,           // Custom X coordinate (null = top-right default)
    wifiTop: null,            // Custom Y coordinate (null = top-right default)
    btLeft: null,             // Custom X coordinate (null = top-right default)
    btTop: null,              // Custom Y coordinate (null = top-right default)
    batteryLeft: null,        // Custom X coordinate (null = top-right default)
    batteryTop: null,         // Custom Y coordinate (null = top-right default)
    storageLeft: null,        // Custom X coordinate (null = top-left default)
    storageTop: null,         // Custom Y coordinate (null = top-left default)
    perfLeft: null,           // Custom X coordinate (null = top-left default)
    perfTop: null,            // Custom Y coordinate (null = top-left default)
    screenDamageOpacity: 0.10, // Glass scratch screen-blend overlay opacity (0.0 to 1.0)
    noiseOverlayOpacity: 0.80, // Fine noise texture soft-light overlay opacity (0.0 to 1.0)
    hudVisible: false,       // HIDDEN BY DEFAULT!
    width: window.innerWidth,
    height: window.innerHeight,
    time: 0
  };

  // --------------------------------------------------------------------------
  // SETTINGS PERSISTENCE (PERSISTS ACROSS REBOOTS & LIVELY RELOADS)
  // --------------------------------------------------------------------------
  const STORAGE_KEY = 'ascii_botanical_settings_v1';
  const THEME_KEYS = ['sakura', 'cyber', 'matrix', 'lotus', 'sunset', 'zen', 'vaporwave', 'nebula', 'emerald', 'crimson', 'amber'];
  const SHAPE_KEYS = ['all', 'sakura', 'daisy', 'peony', 'lotus', 'sunburst', 'camellia', 'carnation', 'orchid'];
  const GLYPH_KEYS = ['classic'];

  function applySettingsObject(data) {
    if (!data || typeof data !== 'object') return;

    if (data.themeKey && PALETTES[data.themeKey]) {
      state.themeKey = data.themeKey;
      state.theme = PALETTES[data.themeKey];
    }
    if (data.flowerShapePreset) {
      state.flowerShapePreset = data.flowerShapePreset;
    }
    if (data.maxFlowers !== undefined) {
      const parsed = parseInt(data.maxFlowers, 10);
      state.maxFlowers = (!isNaN(parsed) && parsed >= 1 && parsed <= 12) ? parsed : 5;
    }
    state.glyphStyle = 'classic';
    if (data.enableLens !== undefined) state.enableLens = !!data.enableLens;
    if (data.enableChroma !== undefined) state.enableChroma = !!data.enableChroma;
    if (data.chromaIntensity !== undefined) {
      const raw = parseFloat(data.chromaIntensity);
      if (!isNaN(raw)) state.chromaIntensity = raw > 2.5 ? raw / 100 : raw;
    }
    if (data.curvature !== undefined) {
      const raw = parseFloat(data.curvature);
      if (!isNaN(raw)) state.curvature = raw > 1.0 ? raw / 100 : raw;
    }
    if (data.autoLensZoom !== undefined) state.autoLensZoom = !!data.autoLensZoom;
    if (data.lensZoom !== undefined) {
      const raw = parseFloat(data.lensZoom);
      if (!isNaN(raw)) state.lensZoom = raw > 1.0 ? raw / 100 : raw;
    }
    if (data.enableAudioReact !== undefined) state.enableAudioReact = !!data.enableAudioReact;
    if (data.audioSensitivity !== undefined) {
      const raw = parseFloat(data.audioSensitivity);
      if (!isNaN(raw)) {
        state.audioSensitivity = raw > 2.5 ? raw / 100 : raw;
      }
    }
    if (data.enableSpectrum !== undefined) state.enableSpectrum = !!data.enableSpectrum;
    if (data.spectrumHeight !== undefined) {
      const raw = parseInt(data.spectrumHeight, 10);
      if (!isNaN(raw)) state.spectrumHeight = Math.max(80, Math.min(360, raw));
    }
    if (data.enableGodRays !== undefined) state.enableGodRays = !!data.enableGodRays;
    if (data.godRaysIntensity !== undefined) {
      const raw = parseFloat(data.godRaysIntensity);
      if (!isNaN(raw)) {
        state.godRaysIntensity = raw > 1.0 ? raw / 100 : raw;
      }
    }
    if (data.enableFireflies !== undefined) state.enableFireflies = !!data.enableFireflies;
    if (data.fireflyCount !== undefined) {
      const raw = parseInt(data.fireflyCount, 10);
      if (!isNaN(raw)) state.fireflyCount = Math.max(5, Math.min(50, raw));
    }
    if (data.trailPersistence !== undefined) state.trailPersistence = parseInt(data.trailPersistence, 10) || 28;
    if (data.enableFlowerGlow !== undefined) state.enableFlowerGlow = !!data.enableFlowerGlow;
    if (data.flowerGlowIntensity !== undefined) {
      const parsed = parseFloat(data.flowerGlowIntensity);
      state.flowerGlowIntensity = (parsed && parsed <= 2.5) ? parsed : 0.70;
    }
    if (data.glowNoiseIntensity !== undefined) {
      const parsed = parseFloat(data.glowNoiseIntensity);
      state.glowNoiseIntensity = (parsed !== undefined && !isNaN(parsed) && parsed >= 0.0 && parsed <= 2.5) ? parsed : 0.75;
    }
    if (data.noiseScale !== undefined) {
      const parsed = parseFloat(data.noiseScale);
      state.noiseScale = (parsed !== undefined && !isNaN(parsed) && parsed >= -2.5 && parsed <= 3.5) ? parsed : 1.0;
    }
    if (data.noiseRoughness !== undefined) {
      const parsed = parseFloat(data.noiseRoughness);
      state.noiseRoughness = (parsed !== undefined && !isNaN(parsed) && parsed >= 0.05 && parsed <= 3.0) ? parsed : 1.0;
    }
    if (data.noiseDetail !== undefined) {
      const parsed = parseInt(data.noiseDetail, 10);
      state.noiseDetail = (!isNaN(parsed) && parsed >= 1 && parsed <= 5) ? parsed : 3;
    }
    if (data.noiseDistortion !== undefined) {
      const parsed = parseFloat(data.noiseDistortion);
      state.noiseDistortion = (!isNaN(parsed) && parsed >= 0.0 && parsed <= 2.0) ? parsed : 0.70;
    }
    if (data.noiseAspect !== undefined) {
      const parsed = parseFloat(data.noiseAspect);
      state.noiseAspect = (!isNaN(parsed) && parsed >= -1.0 && parsed <= 1.0) ? parsed : 0.0;
    }
    if (data.noiseSpeed !== undefined) {
      const parsed = parseFloat(data.noiseSpeed);
      state.noiseSpeed = (!isNaN(parsed) && parsed >= 0.0 && parsed <= 2.0) ? parsed : 0.40;
    }
    const parseCoord = (v) => (v === null || v === undefined || isNaN(parseFloat(v))) ? null : parseFloat(v);
    if (data.enableCalendar !== undefined) state.enableCalendar = !!data.enableCalendar;
    if (data.calendarLeft !== undefined) state.calendarLeft = parseCoord(data.calendarLeft);
    if (data.calendarTop !== undefined) state.calendarTop = parseCoord(data.calendarTop);
    if (data.enableGothicClock !== undefined) state.enableGothicClock = !!data.enableGothicClock;
    if (data.clockFontPreset) {
      const validPresets = ['banner', 'gothic', 'cyber', 'digital', 'runic'];
      if (validPresets.includes(data.clockFontPreset)) {
        state.clockFontPreset = data.clockFontPreset;
        try { setClockFontPreset(data.clockFontPreset, false); } catch (_) {}
      }
    }
    if (data.screenDamageOpacity !== undefined) {
      const raw = parseFloat(data.screenDamageOpacity);
      if (!isNaN(raw)) {
        state.screenDamageOpacity = raw > 1.0 ? raw / 100 : raw;
        const dmg = document.getElementById('screenDamageOverlay');
        const dmg2 = document.getElementById('screenDamageOverlay2');
        if (dmg) dmg.style.opacity = state.screenDamageOpacity;
        if (dmg2) dmg2.style.opacity = state.screenDamageOpacity;
      }
    }
    if (data.noiseOverlayOpacity !== undefined) {
      const raw = parseFloat(data.noiseOverlayOpacity);
      if (!isNaN(raw)) {
        state.noiseOverlayOpacity = raw > 1.0 ? raw / 100 : raw;
        const nEl = document.getElementById('noiseOverlay');
        if (nEl) nEl.style.opacity = state.noiseOverlayOpacity;
      }
    }
    if (data.enableHugeSpectrum !== undefined) state.enableHugeSpectrum = !!data.enableHugeSpectrum;
    if (data.allowWidgetDragging !== undefined) state.allowWidgetDragging = !!data.allowWidgetDragging;
    if (data.enableWifiWidget !== undefined) state.enableWifiWidget = !!data.enableWifiWidget;
    if (data.enableBluetoothWidget !== undefined) state.enableBluetoothWidget = !!data.enableBluetoothWidget;
    if (data.enableBatteryWidget !== undefined) state.enableBatteryWidget = !!data.enableBatteryWidget;
    if (data.enableStorageWidget !== undefined) state.enableStorageWidget = !!data.enableStorageWidget;
    if (data.enablePerfWidget !== undefined) state.enablePerfWidget = !!data.enablePerfWidget;
    if (data.enableRegionFill !== undefined) state.enableRegionFill = !!data.enableRegionFill;
    if (data.enableWidgetBackgrounds !== undefined) state.enableWidgetBackgrounds = !!data.enableWidgetBackgrounds;
    if (data.widgetCurvatureCompensation !== undefined) state.widgetCurvatureCompensation = parseFloat(data.widgetCurvatureCompensation);
    if (data.enableGothicWidget !== undefined) {
      if (data.enableGothicClock === undefined) state.enableGothicClock = !!data.enableGothicWidget;
      if (data.enableHugeSpectrum === undefined) state.enableHugeSpectrum = !!data.enableGothicWidget;
    }
    if (data.clockLeft !== undefined) state.clockLeft = parseCoord(data.clockLeft);
    if (data.clockTop !== undefined) state.clockTop = parseCoord(data.clockTop);
    if (data.spectrumLeft !== undefined) state.spectrumLeft = parseCoord(data.spectrumLeft);
    if (data.spectrumTop !== undefined) state.spectrumTop = parseCoord(data.spectrumTop);
    if (data.wifiLeft !== undefined) state.wifiLeft = parseCoord(data.wifiLeft);
    if (data.wifiTop !== undefined) state.wifiTop = parseCoord(data.wifiTop);
    if (data.btLeft !== undefined) state.btLeft = parseCoord(data.btLeft);
    if (data.btTop !== undefined) state.btTop = parseCoord(data.btTop);
    if (data.batteryLeft !== undefined) state.batteryLeft = parseCoord(data.batteryLeft);
    if (data.batteryTop !== undefined) state.batteryTop = parseCoord(data.batteryTop);
    if (data.storageLeft !== undefined) state.storageLeft = parseCoord(data.storageLeft);
    if (data.storageTop !== undefined) state.storageTop = parseCoord(data.storageTop);
    if (data.perfLeft !== undefined) state.perfLeft = parseCoord(data.perfLeft);
    if (data.perfTop !== undefined) state.perfTop = parseCoord(data.perfTop);

    // CRITICAL STARTUP GUARDS:
    // 1. HUD must ALWAYS start hidden on fresh load/reboot
    // 2. Widgets must ALWAYS start locked on fresh load/reboot
    state.hudVisible = false;
    state.allowWidgetDragging = false;

    try { syncHudControlsFromState(); } catch (_) {}
  }

  function syncHudControlsFromState() {
    const setChecked = (id, val) => {
      const el = document.getElementById(id);
      if (el && el.type === 'checkbox') el.checked = !!val;
    };
    const setSlider = (id, val, dispId, fmt) => {
      const el = document.getElementById(id);
      if (el) el.value = val;
      const disp = dispId ? document.getElementById(dispId) : null;
      if (disp) disp.textContent = fmt ? fmt(val) : `${val}`;
    };

    setChecked('godRaysToggle', state.enableGodRays);
    const grVal = Math.round((state.godRaysIntensity !== undefined ? state.godRaysIntensity : 0.50) * 100);
    setSlider('godRaysSlider', grVal, 'godRaysDisplay', v => `${v}%`);

    setChecked('firefliesToggle', state.enableFireflies);
    setSlider('fireflyCountSlider', state.fireflyCount || 22, 'fireflyCountDisplay');

    setChecked('calendarToggle', state.enableCalendar);
    setChecked('gothicClockToggle', state.enableGothicClock);
    setChecked('hugeSpectrumToggle', state.enableHugeSpectrum);
    setChecked('wifiWidgetToggle', state.enableWifiWidget);
    setChecked('bluetoothWidgetToggle', state.enableBluetoothWidget);
    setChecked('batteryWidgetToggle', state.enableBatteryWidget !== false);
    setChecked('storageWidgetToggle', state.enableStorageWidget !== false);
    setChecked('perfWidgetToggle', state.enablePerfWidget !== false);
    setChecked('widgetBackgroundsToggle', state.enableWidgetBackgrounds !== false);
    setChecked('allowWidgetDraggingToggle', false); // Always locked on startup

    setChecked('lensToggle', state.enableLens);
    setChecked('autoZoomToggle', state.autoLensZoom);
    setChecked('chromaToggle', state.enableChroma);
    setSlider('curvatureSlider', Math.round(state.curvature * 100), 'curvatureDisplay', v => `${v}%`);
    setSlider('lensZoomSlider', Math.round(state.lensZoom * 100), 'lensZoomDisplay', v => `${v}%`);
    setSlider('chromaSlider', Math.round(state.chromaIntensity * 100), 'chromaDisplay', v => `${v}%`);

    setChecked('regionFillToggle', state.enableRegionFill);
    setSlider('persistSlider', state.trailPersistence || 28, 'persistDisplay', v => `${v}s`);

    setChecked('audioReactToggle', state.enableAudioReact);
    setChecked('spectrumToggle', state.enableSpectrum);
    setSlider('audioSensSlider', Math.round((state.audioSensitivity || 1.0) * 100), 'audioSensDisplay', v => `${v}%`);
    setSlider('spectrumHeightSlider', state.spectrumHeight || 240, 'spectrumHeightDisplay', v => `${v}px`);

    setChecked('flowerGlowToggle', state.enableFlowerGlow);
    setSlider('glowSlider', Math.round((state.flowerGlowIntensity || 0.70) * 100), 'glowDisplay', v => `${v}%`);
    setSlider('glowNoiseSlider', Math.round((state.glowNoiseIntensity || 0.75) * 100), 'glowNoiseDisplay', v => `${v}%`);
    setSlider('noiseScaleSlider', Math.round(state.noiseScale * 100), 'noiseScaleDisplay', v => `${(v/100).toFixed(2)}`);
    setSlider('noiseRoughnessSlider', Math.round(state.noiseRoughness * 100), 'noiseRoughnessDisplay', v => `${(v/100).toFixed(2)}`);
    setSlider('noiseDetailSlider', state.noiseDetail || 3, 'noiseDetailDisplay');
    setSlider('noiseDistortionSlider', Math.round((state.noiseDistortion || 0.70) * 100), 'noiseDistortionDisplay', v => `${v}%`);
    setSlider('noiseAspectSlider', Math.round((state.noiseAspect || 0) * 100), 'noiseAspectDisplay', v => `${v}%`);
    setSlider('noiseSpeedSlider', Math.round((state.noiseSpeed || 0.40) * 100), 'noiseSpeedDisplay', v => `${v}%`);

    setSlider('maxFlowersSlider', state.maxFlowers || 5, 'maxFlowersDisplay');

    const dmgVal = Math.round((state.screenDamageOpacity !== undefined ? state.screenDamageOpacity : 0.10) * 100);
    setSlider('screenDamageSlider', dmgVal, 'screenDamageDisplay', v => `${v}%`);

    const noiseVal = Math.round((state.noiseOverlayOpacity !== undefined ? state.noiseOverlayOpacity : 0.80) * 100);
    setSlider('noiseOverlaySlider', noiseVal, 'noiseOverlayDisplay', v => `${v}%`);

    // Clock font buttons
    const clockFontBtns = document.querySelectorAll('.clock-font-btn[data-clock-font]');
    clockFontBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.clockFont === (state.clockFontPreset || 'banner'));
    });

    // Theme buttons
    const themeBtns = document.querySelectorAll('.theme-btn[data-theme]');
    themeBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === state.themeKey);
    });

    // Species buttons
    const speciesBtns = document.querySelectorAll('.species-btn[data-species]');
    speciesBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.species === (state.flowerShapePreset || 'all'));
    });
  }

  let settingsLoaded = false;
  let initialPropertiesReceived = false;
  setTimeout(() => { initialPropertiesReceived = true; }, 1500);

  let saveSettingsTimeout = null;
  function scheduleSettingsSave(immediate = false) {
    if (!settingsLoaded) return;
    if (saveSettingsTimeout) {
      clearTimeout(saveSettingsTimeout);
      saveSettingsTimeout = null;
    }
    if (immediate) {
      saveSettings();
    } else {
      saveSettingsTimeout = setTimeout(() => {
        saveSettingsTimeout = null;
        saveSettings();
      }, 250);
    }
  }

  function saveSettings() {
    if (!settingsLoaded) return;
    try {
      const data = {
        themeKey: state.themeKey,
        glyphStyle: state.glyphStyle,
        flowerShapePreset: state.flowerShapePreset,
        maxFlowers: state.maxFlowers,
        enableLens: state.enableLens,
        enableChroma: state.enableChroma,
        chromaIntensity: state.chromaIntensity,
        curvature: state.curvature,
        autoLensZoom: state.autoLensZoom,
        lensZoom: state.lensZoom,
        enableAudioReact: state.enableAudioReact,
        audioSensitivity: state.audioSensitivity,
        enableSpectrum: state.enableSpectrum,
        spectrumHeight: state.spectrumHeight,
        enableGodRays: state.enableGodRays,
        godRaysIntensity: state.godRaysIntensity,
        enableFireflies: state.enableFireflies,
        fireflyCount: state.fireflyCount,
        trailPersistence: state.trailPersistence,
        enableFlowerGlow: state.enableFlowerGlow,
        flowerGlowIntensity: state.flowerGlowIntensity,
        glowNoiseIntensity: state.glowNoiseIntensity,
        noiseScale: state.noiseScale,
        noiseRoughness: state.noiseRoughness,
        noiseDetail: state.noiseDetail,
        noiseDistortion: state.noiseDistortion,
        noiseAspect: state.noiseAspect,
        noiseSpeed: state.noiseSpeed,
        enableCalendar: state.enableCalendar,
        calendarLeft: state.calendarLeft,
        calendarTop: state.calendarTop,
        enableGothicClock: state.enableGothicClock,
        clockFontPreset: state.clockFontPreset,
        enableHugeSpectrum: state.enableHugeSpectrum,
        allowWidgetDragging: false, // Always locked on startup
        enableWifiWidget: state.enableWifiWidget,
        enableBluetoothWidget: state.enableBluetoothWidget,
        enableBatteryWidget: state.enableBatteryWidget !== false,
        enableStorageWidget: state.enableStorageWidget !== false,
        enablePerfWidget: state.enablePerfWidget !== false,
        enableRegionFill: state.enableRegionFill,
        enableWidgetBackgrounds: state.enableWidgetBackgrounds !== false,
        widgetCurvatureCompensation: state.widgetCurvatureCompensation !== undefined ? state.widgetCurvatureCompensation : 1.0,
        clockLeft: state.clockLeft,
        clockTop: state.clockTop,
        spectrumLeft: state.spectrumLeft,
        spectrumTop: state.spectrumTop,
        wifiLeft: state.wifiLeft,
        wifiTop: state.wifiTop,
        btLeft: state.btLeft,
        btTop: state.btTop,
        batteryLeft: state.batteryLeft,
        batteryTop: state.batteryTop,
        storageLeft: state.storageLeft,
        storageTop: state.storageTop,
        perfLeft: state.perfLeft,
        perfTop: state.perfTop,
        screenDamageOpacity: state.screenDamageOpacity !== undefined ? state.screenDamageOpacity : 0.10,
        noiseOverlayOpacity: state.noiseOverlayOpacity !== undefined ? state.noiseOverlayOpacity : 0.80,
        hudVisible: false // Always closed on startup
      };
      const json = JSON.stringify(data);
      try {
        localStorage.setItem(STORAGE_KEY, json);
      } catch (_) {}
      try {
        document.cookie = `${STORAGE_KEY}=${encodeURIComponent(json)};path=/;max-age=315360000;SameSite=Lax`;
      } catch (_) {}

      // Robust Localhost Persistence Bridge (Saves directly to disk)
      try {
        if (window.fetch) {
          fetch('http://127.0.0.1:28751/api/settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: json,
            keepalive: true
          }).catch(() => {});
        } else {
          const xhr = new XMLHttpRequest();
          xhr.open('POST', 'http://127.0.0.1:28751/api/settings', true);
          xhr.setRequestHeader('Content-Type', 'application/json');
          xhr.send(json);
        }
      } catch (_) {}
    } catch (e) {
      console.warn('Unable to persist settings:', e);
    }
  }

  function loadSettings() {
    // 1. Instant Synchronous Load from window.__SAVED_SETTINGS__ (via settings.js)
    if (window.__SAVED_SETTINGS__ && typeof window.__SAVED_SETTINGS__ === 'object' && Object.keys(window.__SAVED_SETTINGS__).length > 0) {
      applySettingsObject(window.__SAVED_SETTINGS__);
      settingsLoaded = true;
    }

    // 2. Fallback to synchronous settings.json (local file without query string)
    if (!settingsLoaded) {
      try {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', 'settings.json', false);
        xhr.send(null);
        if (xhr.status === 200 || (xhr.status === 0 && xhr.responseText)) {
          const fileData = JSON.parse(xhr.responseText);
          if (fileData && typeof fileData === 'object') {
            applySettingsObject(fileData);
            settingsLoaded = true;
          }
        }
      } catch (_) {}
    }

    // 3. Fallback to localStorage / cookie if available
    if (!settingsLoaded) {
      try {
        let raw = null;
        try {
          raw = localStorage.getItem(STORAGE_KEY);
        } catch (_) {}
        if (!raw) {
          try {
            const match = document.cookie.match(new RegExp('(^|; )' + STORAGE_KEY + '=([^;]*)'));
            if (match) raw = decodeURIComponent(match[2]);
          } catch (_) {}
        }
        if (raw) {
          const data = JSON.parse(raw);
          if (data && typeof data === 'object') {
            applySettingsObject(data);
            settingsLoaded = true;
          }
        }
      } catch (e) {
        console.warn('Unable to load settings:', e);
      }
    }

    // 4. Query background persistence service on localhost (always runs to guarantee freshest state)
    try {
      const xhr = new XMLHttpRequest();
      xhr.open('GET', 'http://127.0.0.1:28751/api/settings?t=' + Date.now(), true);
      xhr.timeout = 2000;
      xhr.onload = function() {
        if (xhr.status === 200 && xhr.responseText) {
          try {
            const svcData = JSON.parse(xhr.responseText);
            if (svcData && typeof svcData === 'object' && Object.keys(svcData).length > 0) {
              applySettingsObject(svcData);
              settingsLoaded = true;
              applyWidgetVisibility();
              syncHudControlsFromState();
              if (svcData.clockFontPreset) setClockFontPreset(svcData.clockFontPreset, false);
            }
          } catch (_) {}
        }
      };
      xhr.send(null);
    } catch (_) {}
  }

  // --------------------------------------------------------------------------
  // LIVELY WALLPAPER NATIVE PROPERTY LISTENER (OFFICIAL PERSISTENCE API)
  // --------------------------------------------------------------------------
  window.livelyPropertyListener = function(name, val) {
    if (!name) return;
    switch (name) {
      case 'themeKey': {
        let selected = null;
        if (typeof val === 'number') {
          selected = THEME_KEYS[val] || 'sakura';
        } else if (typeof val === 'string') {
          const lower = val.toLowerCase().trim();
          selected = THEME_KEYS.find(k => k === lower) || 'sakura';
        }
        if (selected && PALETTES[selected]) {
          applyTheme(selected, false);
        }
        break;
      }
      case 'flowerShapePreset': {
        let selected = null;
        if (typeof val === 'number') {
          selected = SHAPE_KEYS[val] || 'all';
        } else if (typeof val === 'string') {
          const lower = val.toLowerCase();
          selected = SHAPE_KEYS.find(k => lower.includes(k)) || 'all';
        }
        if (selected) {
          state.flowerShapePreset = selected;
          document.querySelectorAll('.species-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-species') === selected);
          });
        }
        break;
      }
      case 'maxFlowers': {
        const valNum = Math.max(1, Math.min(10, parseInt(val, 10) || 5));
        state.maxFlowers = valNum;
        const flSlider = document.getElementById('maxFlowersSlider');
        const flDisplay = document.getElementById('maxFlowersDisplay');
        if (flSlider) flSlider.value = valNum;
        if (flDisplay) flDisplay.textContent = `${valNum}`;
        break;
      }
      case 'glyphStyle': {
        state.glyphStyle = 'classic';
        break;
      }
      case 'enableLens': {
        state.enableLens = !!val;
        const lensToggle = document.getElementById('lensToggle');
        if (lensToggle) lensToggle.checked = state.enableLens;
        break;
      }
      case 'curvature': {
        const cVal = Math.max(0, Math.min(20, parseInt(val, 10) || 0));
        state.curvature = cVal / 100;
        const cSlider = document.getElementById('curvatureSlider');
        const cDisplay = document.getElementById('curvatureDisplay');
        if (cSlider) cSlider.value = cVal;
        if (cDisplay) cDisplay.textContent = `${cVal}%`;
        break;
      }
      case 'autoLensZoom': {
        state.autoLensZoom = !!val;
        const azToggle = document.getElementById('autoZoomToggle');
        if (azToggle) azToggle.checked = state.autoLensZoom;
        break;
      }
      case 'lensZoom': {
        const zVal = Math.max(0, Math.min(50, parseInt(val, 10) || 0));
        state.lensZoom = zVal / 100;
        const zSlider = document.getElementById('lensZoomSlider');
        const zDisplay = document.getElementById('lensZoomDisplay');
        if (zSlider) zSlider.value = zVal;
        if (zDisplay) zDisplay.textContent = `${zVal}%`;
        break;
      }
      case 'enableChroma': {
        state.enableChroma = !!val;
        const chromaToggle = document.getElementById('chromaToggle');
        if (chromaToggle) chromaToggle.checked = state.enableChroma;
        break;
      }
      case 'chromaIntensity': {
        const cVal = Math.max(10, Math.min(250, parseInt(val, 10) || 120));
        state.chromaIntensity = cVal / 100;
        const cSlider = document.getElementById('chromaSlider');
        const cDisplay = document.getElementById('chromaDisplay');
        if (cSlider) cSlider.value = cVal;
        if (cDisplay) cDisplay.textContent = `${cVal}%`;
        break;
      }
      case 'enableAudioReact': {
        state.enableAudioReact = !!val;
        break;
      }
      case 'audioSensitivity': {
        const raw = parseFloat(val);
        if (!isNaN(raw)) {
          const sVal = raw <= 2.5 ? Math.round(raw * 100) : Math.round(raw);
          state.audioSensitivity = Math.max(20, Math.min(250, sVal)) / 100;
        }
        break;
      }
      case 'enableSpectrum': {
        state.enableSpectrum = !!val;
        break;
      }
      case 'spectrumHeight': {
        const raw = parseInt(val, 10);
        if (!isNaN(raw)) {
          state.spectrumHeight = Math.max(80, Math.min(360, raw));
        }
        break;
      }
      case 'enableGodRays': {
        state.enableGodRays = !!val;
        break;
      }
      case 'godRaysIntensity': {
        const raw = parseFloat(val);
        if (!isNaN(raw)) {
          const gVal = raw <= 1.0 ? Math.round(raw * 100) : Math.round(raw);
          state.godRaysIntensity = Math.max(10, Math.min(100, gVal)) / 100;
        }
        break;
      }
      case 'screenDamageOpacity': {
        const raw = parseFloat(val);
        if (!isNaN(raw)) {
          const dmgVal = raw <= 1.0 ? Math.round(raw * 100) : Math.round(raw);
          state.screenDamageOpacity = Math.max(0, Math.min(100, dmgVal)) / 100;
          const dmgEl = document.getElementById('screenDamageOverlay');
          const dmg2El = document.getElementById('screenDamageOverlay2');
          if (dmgEl) dmgEl.style.opacity = state.screenDamageOpacity;
          if (dmg2El) dmg2El.style.opacity = state.screenDamageOpacity;
          const dmgSlider = document.getElementById('screenDamageSlider');
          const dmgDisplay = document.getElementById('screenDamageDisplay');
          if (dmgSlider) dmgSlider.value = Math.round(state.screenDamageOpacity * 100);
          if (dmgDisplay) dmgDisplay.textContent = `${Math.round(state.screenDamageOpacity * 100)}%`;
        }
        break;
      }
      case 'noiseOverlayOpacity': {
        const raw = parseFloat(val);
        if (!isNaN(raw)) {
          const nVal = raw <= 1.0 ? Math.round(raw * 100) : Math.round(raw);
          state.noiseOverlayOpacity = Math.max(0, Math.min(100, nVal)) / 100;
          const nEl = document.getElementById('noiseOverlay');
          if (nEl) nEl.style.opacity = state.noiseOverlayOpacity;
          const nSlider = document.getElementById('noiseOverlaySlider');
          const nDisplay = document.getElementById('noiseOverlayDisplay');
          if (nSlider) nSlider.value = Math.round(state.noiseOverlayOpacity * 100);
          if (nDisplay) nDisplay.textContent = `${Math.round(state.noiseOverlayOpacity * 100)}%`;
        }
        break;
      }
      case 'enableFireflies': {
        state.enableFireflies = !!val;
        break;
      }
      case 'fireflyCount': {
        const raw = parseInt(val, 10);
        if (!isNaN(raw)) {
          state.fireflyCount = Math.max(5, Math.min(50, raw));
        }
        break;
      }
      case 'enableFlowerGlow': {
        state.enableFlowerGlow = !!val;
        const glowToggle = document.getElementById('flowerGlowToggle');
        if (glowToggle) glowToggle.checked = state.enableFlowerGlow;
        break;
      }
      case 'flowerGlowIntensity': {
        const gVal = Math.max(10, Math.min(200, parseInt(val, 10) || 70));
        state.flowerGlowIntensity = gVal / 100;
        const gSlider = document.getElementById('glowSlider');
        const gDisplay = document.getElementById('glowDisplay');
        if (gSlider) gSlider.value = gVal;
        if (gDisplay) gDisplay.textContent = `${gVal}%`;
        break;
      }
      case 'glowNoiseIntensity': {
        const parsed = parseInt(val, 10);
        const gnVal = isNaN(parsed) ? 75 : Math.max(0, Math.min(200, parsed));
        state.glowNoiseIntensity = gnVal / 100;
        const gnSlider = document.getElementById('glowNoiseSlider');
        const gnDisplay = document.getElementById('glowNoiseDisplay');
        if (gnSlider) gnSlider.value = gnVal;
        if (gnDisplay) gnDisplay.textContent = `${gnVal}%`;
        updateGlassNoiseCSS();
        break;
      }
      case 'noiseScale': {
        const parsed = parseInt(val, 10);
        const nsVal = isNaN(parsed) ? 100 : Math.max(-200, Math.min(300, parsed));
        state.noiseScale = nsVal / 100;
        const nsSlider = document.getElementById('noiseScaleSlider');
        const nsDisplay = document.getElementById('noiseScaleDisplay');
        if (nsSlider) nsSlider.value = nsVal;
        if (nsDisplay) nsDisplay.textContent = `${nsVal}%`;
        initFrostedGlassNoiseTexture();
        break;
      }
      case 'noiseRoughness': {
        const parsed = parseInt(val, 10);
        const nrVal = isNaN(parsed) ? 100 : Math.max(10, Math.min(250, parsed));
        state.noiseRoughness = nrVal / 100;
        const nrSlider = document.getElementById('noiseRoughnessSlider');
        const nrDisplay = document.getElementById('noiseRoughnessDisplay');
        if (nrSlider) nrSlider.value = nrVal;
        if (nrDisplay) nrDisplay.textContent = `${nrVal}%`;
        initFrostedGlassNoiseTexture();
        updateGlassNoiseCSS();
        break;
      }
      case 'noiseDetail': {
        const parsed = parseInt(val, 10);
        const ndVal = isNaN(parsed) ? 3 : Math.max(1, Math.min(5, parsed));
        state.noiseDetail = ndVal;
        const ndSlider = document.getElementById('noiseDetailSlider');
        const ndDisplay = document.getElementById('noiseDetailDisplay');
        if (ndSlider) ndSlider.value = ndVal;
        if (ndDisplay) ndDisplay.textContent = `${ndVal} Octaves`;
        initFrostedGlassNoiseTexture();
        break;
      }
      case 'noiseDistortion': {
        const parsed = parseInt(val, 10);
        const nwVal = isNaN(parsed) ? 70 : Math.max(0, Math.min(200, parsed));
        state.noiseDistortion = nwVal / 100;
        const nwSlider = document.getElementById('noiseDistortionSlider');
        const nwDisplay = document.getElementById('noiseDistortionDisplay');
        if (nwSlider) nwSlider.value = nwVal;
        if (nwDisplay) nwDisplay.textContent = `${nwVal}%`;
        initFrostedGlassNoiseTexture();
        break;
      }
      case 'noiseAspect': {
        const parsed = parseInt(val, 10);
        const naVal = isNaN(parsed) ? 0 : Math.max(-100, Math.min(100, parsed));
        state.noiseAspect = naVal / 100;
        const naSlider = document.getElementById('noiseAspectSlider');
        const naDisplay = document.getElementById('noiseAspectDisplay');
        if (naSlider) naSlider.value = naVal;
        if (naDisplay) {
          naDisplay.textContent = (naVal === 0 ? 'Uniform' : (naVal < 0 ? `${-naVal}% Fluted` : `${naVal}% Brushed`));
        }
        initFrostedGlassNoiseTexture();
        break;
      }
      case 'noiseSpeed': {
        const parsed = parseInt(val, 10);
        const nspVal = isNaN(parsed) ? 40 : Math.max(0, Math.min(200, parsed));
        state.noiseSpeed = nspVal / 100;
        const nspSlider = document.getElementById('noiseSpeedSlider');
        const nspDisplay = document.getElementById('noiseSpeedDisplay');
        if (nspSlider) nspSlider.value = nspVal;
        if (nspDisplay) nspDisplay.textContent = (nspVal === 0 ? 'Frozen' : `${nspVal}%`);
        break;
      }
      case 'trailPersistence': {
        const pVal = Math.max(10, Math.min(60, parseInt(val, 10) || 28));
        state.trailPersistence = pVal;
        const pSlider = document.getElementById('persistSlider');
        const pDisplay = document.getElementById('persistDisplay');
        if (pSlider) pSlider.value = pVal;
        if (pDisplay) pDisplay.textContent = `${pVal}s`;
        break;
      }
      case 'enableCalendar': {
        state.enableCalendar = !!val;
        const calToggle = document.getElementById('calendarToggle');
        if (calToggle) calToggle.checked = state.enableCalendar;
        applyWidgetVisibility();
        break;
      }
      case 'enableGothicClock': {
        state.enableGothicClock = !!val;
        const clockToggle = document.getElementById('gothicClockToggle');
        if (clockToggle) clockToggle.checked = state.enableGothicClock;
        applyWidgetVisibility();
        break;
      }
      case 'clockFontPreset': {
        const presets = ['banner', 'gothic', 'cyber', 'digital', 'runic'];
        let selected = 'banner';
        if (typeof val === 'number') {
          selected = presets[val] || 'banner';
        } else if (typeof val === 'string') {
          const lower = val.toLowerCase().trim();
          selected = presets.find(p => lower.includes(p)) || 'banner';
        }
        setClockFontPreset(selected, true);
        break;
      }
      case 'enableHugeSpectrum': {
        state.enableHugeSpectrum = !!val;
        applyWidgetVisibility();
        break;
      }
      case 'allowWidgetDragging': {
        state.allowWidgetDragging = !!val;
        const dragToggle = document.getElementById('allowWidgetDraggingToggle');
        if (dragToggle) dragToggle.checked = state.allowWidgetDragging;
        applyWidgetDragState();
        break;
      }
      case 'enableWifiWidget': {
        state.enableWifiWidget = !!val;
        const wifiToggle = document.getElementById('wifiWidgetToggle');
        if (wifiToggle) wifiToggle.checked = state.enableWifiWidget;
        applyWidgetVisibility();
        break;
      }
      case 'enableBluetoothWidget': {
        state.enableBluetoothWidget = !!val;
        const btToggle = document.getElementById('bluetoothWidgetToggle');
        if (btToggle) btToggle.checked = state.enableBluetoothWidget;
        applyWidgetVisibility();
        break;
      }
      case 'enableBatteryWidget': {
        state.enableBatteryWidget = !!val;
        const battToggle = document.getElementById('batteryWidgetToggle');
        if (battToggle) battToggle.checked = state.enableBatteryWidget;
        applyWidgetVisibility();
        break;
      }
      case 'enableStorageWidget': {
        state.enableStorageWidget = !!val;
        const sToggle = document.getElementById('storageWidgetToggle');
        if (sToggle) sToggle.checked = state.enableStorageWidget;
        applyWidgetVisibility();
        break;
      }
      case 'enablePerfWidget': {
        state.enablePerfWidget = !!val;
        const pToggle = document.getElementById('perfWidgetToggle');
        if (pToggle) pToggle.checked = state.enablePerfWidget;
        applyWidgetVisibility();
        break;
      }
      case 'enableRegionFill': {
        state.enableRegionFill = !!val;
        const regionToggle = document.getElementById('regionFillToggle');
        if (regionToggle) regionToggle.checked = state.enableRegionFill;
        break;
      }
      case 'enableWidgetBackgrounds': {
        state.enableWidgetBackgrounds = !!val;
        const bgToggle = document.getElementById('widgetBackgroundsToggle');
        if (bgToggle) bgToggle.checked = state.enableWidgetBackgrounds;
        break;
      }
      case 'widgetCurvatureCompensation': {
        const num = parseFloat(val);
        state.widgetCurvatureCompensation = num > 2 ? num / 100 : num;
        break;
      }
      case 'enableGothicWidget': {
        state.enableGothicClock = !!val;
        state.enableHugeSpectrum = !!val;
        applyWidgetVisibility();
        break;
      }
    }
    try { syncHudControlsFromState(); } catch (_) {}
    if (initialPropertiesReceived && settingsLoaded) {
      scheduleSettingsSave();
    }
  };

  // --------------------------------------------------------------------------
  // AUDIO VISUALIZER LISTENER (LIVELY WALLPAPER NATIVE AUDIO API)
  // --------------------------------------------------------------------------
  const audioState = {
    hasSignal: false,
    rawBass: 0,
    rawMid: 0,
    rawTreble: 0,
    bass: 0,
    mid: 0,
    treble: 0,
    energy: 0,
    beat: 0,
    beatCooldown: 0,
    rollingBass: 0.15,
    dynamicPeak: 0.20,
    spectrum: new Float32Array(48),
    lastUpdate: 0
  };

  window.livelyAudioListener = function(audioArray) {
    if (!audioArray || !audioArray.length) return;
    audioState.hasSignal = true;
    audioState.lastUpdate = performance.now();

    const len = audioArray.length;

    // 1. Dynamic AGC: Track maximum observed audio level to normalize whisper-quiet or loud audio
    let currentMax = 0.001;
    for (let i = 0; i < len; i++) {
      if (audioArray[i] > currentMax) currentMax = audioArray[i];
    }
    // Instant attack on peaks, smooth gradual release floor
    if (currentMax > audioState.dynamicPeak) {
      audioState.dynamicPeak = currentMax;
    }

    // Normalization scale factor (boosts lower listening volumes so visualizers dance richly)
    const normFactor = 1.0 / Math.max(0.06, audioState.dynamicPeak);
    const sens = (state.audioSensitivity || 1.0);

    // 2. Frequency Analysis with Perceptual Weighting
    // Sub-bass and low frequencies: 0%..18%
    let bSum = 0, bCount = 0;
    const bEnd = Math.max(2, Math.floor(len * 0.18));
    for (let i = 0; i < bEnd; i++) {
      bSum += audioArray[i];
      bCount++;
    }
    const bAvg = (bCount ? (bSum / bCount) : 0) * normFactor;

    // Mid frequencies: 18%..55%
    let mSum = 0, mCount = 0;
    const mEnd = Math.max(bEnd + 1, Math.floor(len * 0.55));
    for (let i = bEnd; i < mEnd; i++) {
      mSum += audioArray[i];
      mCount++;
    }
    const mAvg = (mCount ? (mSum / mCount) : 0) * normFactor;

    // Highs / Treble: 55%..100%
    let tSum = 0, tCount = 0;
    for (let i = mEnd; i < len; i++) {
      tSum += audioArray[i];
      tCount++;
    }
    const tAvg = (tCount ? (tSum / tCount) : 0) * normFactor;

    // Raw boosted levels
    audioState.rawBass = Math.min(2.5, bAvg * 2.2 * sens);
    audioState.rawMid = Math.min(2.0, mAvg * 2.0 * sens);
    audioState.rawTreble = Math.min(2.0, tAvg * 2.4 * sens);

    // Dynamic Beat Detection: compares instant bass burst against rolling bass average
    if (audioState.rawBass > audioState.rollingBass * 1.35 + 0.12 && audioState.beatCooldown <= 0) {
      audioState.beat = 1.0;
      audioState.beatCooldown = 0.18; // 180ms refractory period
    }

    // 3. 48-Band Smoothed Frequency Spectrum
    const numBars = 48;
    const binStep = Math.max(1, Math.floor(len / numBars));
    for (let b = 0; b < numBars; b++) {
      let bSumVal = 0, bCnt = 0;
      const start = b * binStep;
      const end = Math.min(len, start + binStep);
      for (let i = start; i < end; i++) {
        bSumVal += audioArray[i];
        bCnt++;
      }
      // Perceptual tilt: boost treble and bass where music is naturally quieter
      const tilt = 1.0 + (b < 10 ? 0.35 : (b > 32 ? 0.45 : 0.0));
      const rawVal = bCnt ? Math.min(1.5, (bSumVal / bCnt) * normFactor * sens * 1.4 * tilt) : 0;
      const cur = audioState.spectrum[b];
      audioState.spectrum[b] = rawVal > cur ? (cur + (rawVal - cur) * 0.85) : cur;
    }
  };

  // --------------------------------------------------------------------------
  // MEDIA LISTENER (LIVELY WALLPAPER SYSTEM NOW PLAYING API)
  // --------------------------------------------------------------------------
  const currentTrackData = {
    title: 'No Media Active',
    artist: 'Awaiting Audio Stream',
    album: '',
    thumbnail: null,
    isPlaying: false,
    duration: 0,
    elapsed: 0,
    lastUpdate: 0
  };

  window.livelyCurrentTrack = function(data) {
    if (!data) {
      currentTrackData.isPlaying = false;
      currentTrackData.title = 'No Media Active';
      currentTrackData.artist = 'Awaiting Audio Stream';
      currentTrackData.album = '';
      currentTrackData.thumbnail = null;
      return;
    }

    try {
      const obj = (typeof data === 'string') ? JSON.parse(data) : data;
      if (obj && (obj.Title || obj.Artist)) {
        currentTrackData.title = obj.Title || 'Unknown Title';
        currentTrackData.artist = obj.Artist || 'Unknown Artist';
        currentTrackData.album = obj.AlbumTitle || '';
        currentTrackData.thumbnail = obj.Thumbnail || null;
        currentTrackData.isPlaying = true;
        currentTrackData.lastUpdate = performance.now();
        if (obj.Duration) currentTrackData.duration = parseFloat(obj.Duration) || 0;
        if (obj.Position) currentTrackData.elapsed = parseFloat(obj.Position) || 0;
      } else {
        currentTrackData.isPlaying = false;
        currentTrackData.title = 'No Media Active';
        currentTrackData.artist = 'Awaiting Audio Stream';
        currentTrackData.album = '';
        currentTrackData.thumbnail = null;
      }
    } catch (_) {}
  };

  function updateAudioState(dt) {
    if (!state.enableAudioReact) {
      audioState.bass = 0;
      audioState.mid = 0;
      audioState.treble = 0;
      audioState.energy = 0;
      audioState.beat = 0;
      audioState.spectrum.fill(0);
      return;
    }

    const now = performance.now();
    const isSilent = (now - audioState.lastUpdate > 2500);

    // Dynamic peak release (AGC relaxation)
    audioState.dynamicPeak = Math.max(0.08, audioState.dynamicPeak * Math.exp(-0.35 * dt));

    if (isSilent) {
      // Atmospheric ambient breathing pulse when music is paused
      const slowTime = state.time * 0.9;
      const pulseA = (Math.sin(slowTime * 1.2) * 0.5 + 0.5);
      const pulseB = (Math.sin(slowTime * 2.4 + 1.2) * 0.5 + 0.5);
      audioState.bass = 0.18 + pulseA * 0.22;
      audioState.mid = 0.12 + pulseB * 0.18;
      audioState.treble = 0.10 + (Math.cos(slowTime * 1.6) * 0.5 + 0.5) * 0.16;
      audioState.energy = audioState.bass * 0.5 + audioState.mid * 0.3 + audioState.treble * 0.2;

      // Gentle undulating sine rhythm across spectrum bars
      const numBars = 48;
      const waveT = state.time * 3.2;
      for (let b = 0; b < numBars; b++) {
        const syn = (Math.sin(b * 0.25 + waveT) * 0.5 + 0.5) * 0.38 +
                    (Math.cos(b * 0.45 - waveT * 0.8) * 0.5 + 0.5) * 0.22;
        audioState.spectrum[b] += (syn - audioState.spectrum[b]) * Math.min(1.0, dt * 6.0);
      }
    } else {
      // Delta-time based smooth attack & release
      const attackRate = Math.min(1.0, dt * 24.0);
      const decayRate = Math.exp(-5.5 * dt);

      audioState.bass += (audioState.rawBass - audioState.bass) * attackRate;
      audioState.mid += (audioState.rawMid - audioState.mid) * attackRate;
      audioState.treble += (audioState.rawTreble - audioState.treble) * attackRate;
      audioState.energy = (audioState.bass * 0.55 + audioState.mid * 0.25 + audioState.treble * 0.20);

      // Rolling bass average for dynamic beat tracking
      audioState.rollingBass += (audioState.bass - audioState.rollingBass) * Math.min(1.0, dt * 2.5);

      audioState.rawBass *= decayRate;
      audioState.rawMid *= decayRate;
      audioState.rawTreble *= decayRate;

      // Decay spectrum bars smoothly
      const specDecay = Math.exp(-6.5 * dt);
      for (let b = 0; b < 48; b++) {
        audioState.spectrum[b] *= specDecay;
      }
    }

    if (audioState.beat > 0) audioState.beat *= Math.exp(-12.0 * dt);
    if (audioState.beatCooldown > 0) audioState.beatCooldown = Math.max(0, audioState.beatCooldown - dt);
  }

  // --------------------------------------------------------------------------
  // COLOR UTILITIES: HIGH-PRECISION MULTI-TONE BOTANICAL BLENDING & HSL JITTER
  // --------------------------------------------------------------------------
  function hexToRgb(hex) {
    if (!hex) return { r: 255, g: 255, b: 255 };
    let clean = hex.replace('#', '');
    if (clean.length === 3) {
      clean = clean.split('').map(c => c + c).join('');
    }
    const num = parseInt(clean, 16);
    if (isNaN(num)) return { r: 255, g: 255, b: 255 };
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  function rgbToHex(r, g, b) {
    const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
    const toHex = v => clamp(v).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function blendColors(hexA, hexB, t) {
    t = Math.max(0, Math.min(1, t));
    const cA = hexToRgb(hexA);
    const cB = hexToRgb(hexB);
    return rgbToHex(
      cA.r + (cB.r - cA.r) * t,
      cA.g + (cB.g - cA.g) * t,
      cA.b + (cB.b - cA.b) * t
    );
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return { h: h * 360, s, l };
  }

  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360;
    s = Math.max(0, Math.min(1, s));
    l = Math.max(0, Math.min(1, l));
    if (s === 0) {
      const val = Math.round(l * 255);
      return { r: val, g: val, b: val };
    }
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    return {
      r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
      g: Math.round(hue2rgb(p, q, h) * 255),
      b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255)
    };
  }

  function adjustHsl(hex, dh = 0, ds = 0, dl = 0) {
    const rgb = hexToRgb(hex);
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const newRgb = hslToRgb(hsl.h + dh, hsl.s + ds, hsl.l + dl);
    return rgbToHex(newRgb.r, newRgb.g, newRgb.b);
  }

  // Color helper: converts hex to rgba string
  function hexToRgba(hex, alpha = 1.0) {
    if (!hex) return `rgba(255, 255, 255, ${alpha})`;
    const rgb = hexToRgb(hex);
    const a = Math.max(0, Math.min(1, alpha)).toFixed(3);
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a})`;
  }

  // Mouse State
  const mouse = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    normX: 0.5,
    normY: 0.5,
    vx: 0,
    vy: 0,
    speed: 0,
    isDown: false,
    lastMoveTime: Date.now(),
    stillAnchorX: window.innerWidth / 2,
    stillAnchorY: window.innerHeight / 2,
    stillStartTime: Date.now(),
    hasBloomedAtStill: false
  };

  // Parallax Coordinates (Logical 4-Layer Depth System)
  const parallax = {
    currentX: 0,
    currentY: 0,
    targetX: 0,
    targetY: 0
  };

  // Canvases
  const mainCanvas = document.getElementById('asciiCanvas');
  const offCanvas = document.createElement('canvas');
  const offCtx = offCanvas.getContext('2d', { alpha: false });
  const hud = document.getElementById('hud');
  const floatingPill = document.getElementById('floatingPill');

  // Frosted Glass Noise Canvas & Pattern
  const frostedNoiseCanvas = document.createElement('canvas');
  frostedNoiseCanvas.width = 256;
  frostedNoiseCanvas.height = 256;
  let frostedNoisePattern = null;

  // Reusable Underglow Scratch Canvas for Seamless Radially Masked Noise Texture
  const GLOW_SCRATCH_SIZE = 640;
  const glowScratchCanvas = document.createElement('canvas');
  glowScratchCanvas.width = GLOW_SCRATCH_SIZE;
  glowScratchCanvas.height = GLOW_SCRATCH_SIZE;
  const glowScratchCtx = glowScratchCanvas.getContext('2d');

  function updateGlassNoiseCSS() {
    const baseOpacity = 0.055;
    const intensity = (state.glowNoiseIntensity !== undefined ? state.glowNoiseIntensity : 0.75);
    const roughness = (state.noiseRoughness !== undefined ? state.noiseRoughness : 1.0);
    const effOpacity = Math.max(0.005, Math.min(0.20, baseOpacity * (intensity / 0.75) * (0.6 + roughness * 0.4)));
    try {
      document.documentElement.style.setProperty('--glass-noise-opacity', effOpacity.toFixed(4));
    } catch (_) {}
  }

  function initFrostedGlassNoiseTexture() {
    const size = 256;
    const nCtx = frostedNoiseCanvas.getContext('2d');
    const imgData = nCtx.createImageData(size, size);
    const data = imgData.data;
    const twoPi = Math.PI * 2;

    const scale = (state.noiseScale !== undefined ? state.noiseScale : 1.0);
    const roughness = (state.noiseRoughness !== undefined ? state.noiseRoughness : 1.0);
    const detail = Math.max(1, Math.min(5, parseInt(state.noiseDetail, 10) || 3));
    const warp = (state.noiseDistortion !== undefined ? state.noiseDistortion : 0.70);
    const aspect = (state.noiseAspect !== undefined ? state.noiseAspect : 0.0);

    // Anisotropic stretch: fluted/reeded glass vs brushed glass
    const aspectFactor = Math.pow(2.0, aspect * 1.5);
    const effScale = (Math.abs(scale) < 0.02) ? (scale < 0 ? -0.02 : 0.02) : scale;
    const effScaleX = effScale * aspectFactor;
    const effScaleY = effScale / aspectFactor;

    // Dynamic macro-grain calculation for scales way below 20%:
    // When |scale| < 0.4 (sub-40%), quantize grain cells into chunky crystalline facets
    const absScale = Math.max(0.01, Math.abs(scale));
    const grainStep = (absScale < 0.4) ? Math.max(1, Math.min(16, Math.round(1 / Math.max(0.04, absScale)))) : 1;
    const stepX = Math.max(1, Math.round(grainStep * (aspect < 0 ? 1 : aspectFactor)));
    const stepY = Math.max(1, Math.round(grainStep * (aspect > 0 ? 1 : 1 / aspectFactor)));

    // Weighting between high-frequency grain and continuous harmonic waves
    const weightGrain = Math.max(0.05, Math.min(0.75, 0.34 * roughness));
    const waveWeightTotal = 1.0 - weightGrain;

    for (let y = 0; y < size; y++) {
      const ny = y / size;
      const cosY = Math.cos(ny * twoPi);
      const sinY = Math.sin(ny * twoPi);

      for (let x = 0; x < size; x++) {
        const nx = x / size;
        const cosX = Math.cos(nx * twoPi);
        const sinX = Math.sin(nx * twoPi);

        // Fractal harmonic octaves of caustic refraction waves
        let waveSum = 0;
        let waveAmpSum = 0;
        let curAmp = 1.0;

        for (let oct = 0; oct < detail; oct++) {
          const octFreq = (oct === 0 ? 4.0 : (oct === 1 ? 9.0 : (oct === 2 ? 18.0 : (oct === 3 ? 32.0 : 54.0))));
          const fx = nx * twoPi * octFreq * effScaleX;
          const fy = ny * twoPi * octFreq * effScaleY;

          // Caustic warp modulation
          const wPhaseX = sinY * (2.8 * warp * curAmp);
          const wPhaseY = cosX * (2.8 * warp * curAmp);

          const hVal = Math.sin(fx + wPhaseX) * Math.cos(fy + wPhaseY);
          waveSum += (hVal * 0.5 + 0.5) * curAmp;
          waveAmpSum += curAmp;

          curAmp *= 0.52 * (0.8 + roughness * 0.2); // Roughness controls octave persistence
        }

        const normWave = waveAmpSum > 0 ? (waveSum / waveAmpSum) : 0.5;

        // Quantized pseudo-random hash grain with coordinate inversion for negative scales
        const gx = Math.floor(x / stepX) * stepX;
        const gy = Math.floor(y / stepY) * stepY;
        const sx = (scale < 0) ? (size - 1 - gx) : gx;
        const sy = (scale < 0) ? (size - 1 - gy) : gy;
        const seed = (sx * 374761393 + sy * 668265263) ^ 0x5bf03635;
        const hGrain = (((seed ^ (seed >> 13)) * 1274126177) & 0xffff) / 65535.0;

        // Combined frosted glass scatter factor (0.0 to 1.0)
        const combined = Math.max(0.0, Math.min(1.0,
          waveWeightTotal * normWave + weightGrain * hGrain
        ));

        const lum = Math.round(combined * 255);
        const idx = (y * size + x) * 4;
        data[idx] = lum;
        data[idx + 1] = lum;
        data[idx + 2] = lum;
        data[idx + 3] = Math.round(combined * 215); // Translucent frosted alpha mask
      }
    }

    nCtx.putImageData(imgData, 0, 0);
    if (offCtx) {
      try {
        frostedNoisePattern = offCtx.createPattern(frostedNoiseCanvas, 'repeat');
      } catch (_) {}
    }
    updateGlassNoiseCSS();
  }

  function updateFontMetrics() {
    offCtx.font = `bold ${state.fontSize}px Consolas, "Courier New", monospace`;
    const m = offCtx.measureText('M');
    state.charW = m.width || (state.fontSize * 0.6);
    state.charH = state.fontSize * 1.18;
  }

  // --------------------------------------------------------------------------
  // CRISP WEBGL PASS (SUBTLE GLASS CURVATURE, ZERO CURSOR WARP, ZERO BLUR)
  // --------------------------------------------------------------------------
  let gl = null;
  let glProgram = null;
  let glTex = null;
  let glQuadBuffer = null;
  let glUniforms = {};

  const VERTEX_SRC = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = (a_pos + 1.0) * 0.5;
      v_uv.y = 1.0 - v_uv.y;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAGMENT_SRC = `
    precision highp float;
    varying vec2 v_uv;
    uniform sampler2D u_texture;
    uniform vec2 u_resolution;
    uniform float u_distortion;
    uniform float u_zoom;
    uniform float u_chromaIntensity;
    uniform int u_enableLens;
    uniform int u_enableChroma;

    void main() {
      vec2 uv = v_uv;
      float aspect = u_resolution.x / u_resolution.y;

      vec2 d = uv - vec2(0.5);
      d.x *= aspect;

      // Compensate lens curvature zoom to eliminate black borders
      if (u_zoom > 0.001) {
        d /= u_zoom;
      }

      float r2 = dot(d, d);
      vec2 warpedUv = uv;

      // Subtle, gentle glass curvature (NO cursor warp!)
      if (u_enableLens == 1 && u_distortion > 0.001) {
        vec2 barrelD = d * (1.0 + u_distortion * r2);
        barrelD.x /= aspect;
        warpedUv = vec2(0.5) + barrelD;
      } else if (u_zoom > 0.001) {
        vec2 scaledD = d;
        scaledD.x /= aspect;
        warpedUv = vec2(0.5) + scaledD;
      }

      if (warpedUv.x < 0.0 || warpedUv.x > 1.0 || warpedUv.y < 0.0 || warpedUv.y > 1.0) {
        gl_FragColor = vec4(0.015, 0.02, 0.03, 1.0);
        return;
      }

      // Rich edge chromatic dispersion with customizable intensity & audio beat punch
      if (u_enableChroma == 1 && u_chromaIntensity > 0.0001) {
        vec2 ca = d * (u_chromaIntensity * r2);
        float r = texture2D(u_texture, warpedUv + ca).r;
        float g = texture2D(u_texture, warpedUv).g;
        float b = texture2D(u_texture, warpedUv - ca).b;
        gl_FragColor = vec4(r, g, b, 1.0);
      } else {
        gl_FragColor = texture2D(u_texture, warpedUv);
      }
    }
  `;

  function initWebGL() {
    gl = mainCanvas.getContext('webgl', { antialias: false, depth: false }) ||
         mainCanvas.getContext('experimental-webgl');

    if (!gl) return false;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SRC);
    glProgram = gl.createProgram();
    gl.attachShader(glProgram, vs);
    gl.attachShader(glProgram, fs);
    gl.linkProgram(glProgram);

    gl.useProgram(glProgram);

    glQuadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, glQuadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
      -1, -1,  1, -1,  -1, 1,  1, 1
    ]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(glProgram, 'a_pos');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    glUniforms = {
      texture: gl.getUniformLocation(glProgram, 'u_texture'),
      resolution: gl.getUniformLocation(glProgram, 'u_resolution'),
      distortion: gl.getUniformLocation(glProgram, 'u_distortion'),
      zoom: gl.getUniformLocation(glProgram, 'u_zoom'),
      chromaIntensity: gl.getUniformLocation(glProgram, 'u_chromaIntensity'),
      enableLens: gl.getUniformLocation(glProgram, 'u_enableLens'),
      enableChroma: gl.getUniformLocation(glProgram, 'u_enableChroma')
    };

    glTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, glTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    // Crisp NEAREST Filtering (Zero blur!)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

    return true;
  }

  function renderWebGLPass() {
    if (!gl) {
      const ctx2d = mainCanvas.getContext('2d');
      ctx2d.drawImage(offCanvas, 0, 0);
      return;
    }

    gl.viewport(0, 0, state.width, state.height);
    gl.useProgram(glProgram);

    gl.bindTexture(gl.TEXTURE_2D, glTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, offCanvas);

    const aspect = state.width / state.height;
    const cornerR2 = (0.5 * aspect) * (0.5 * aspect) + 0.25;
    const autoZoom = (state.enableLens && state.autoLensZoom !== false)
      ? (1.0 + state.curvature * cornerR2 * 1.015)
      : 1.0;

    // Subwoofer Bass Kick: Micro-zoom bounce (+1.8%) and subtle glass flex on deep bass hits!
    const bassPower = state.enableAudioReact ? (audioState.bass * 0.70 + audioState.beat * 0.50) : 0.0;
    const totalZoom = autoZoom * (1.0 + (state.lensZoom || 0.0)) * (1.0 + bassPower * 0.018);
    const effectiveDistortion = state.enableLens ? (state.curvature * (1.0 + bassPower * 0.25)) : 0.0;

    // Rich chroma: 0.012 at 1.0, scaled by state.chromaIntensity (default 1.20 -> 0.0144)
    // Musical beat punch: audio bass expands chromatic fringes on heavy beats!
    const baseChroma = 0.012 * (state.chromaIntensity !== undefined ? state.chromaIntensity : 1.20);
    const audioChromaPunch = state.enableAudioReact ? (audioState.bass * 0.85 + audioState.beat * 0.60) : 0.0;
    const effectiveChroma = state.enableChroma ? (baseChroma * (1.0 + audioChromaPunch)) : 0.0;

    gl.uniform2f(glUniforms.resolution, state.width, state.height);
    gl.uniform1f(glUniforms.distortion, effectiveDistortion);
    gl.uniform1f(glUniforms.zoom, totalZoom);
    gl.uniform1f(glUniforms.chromaIntensity, effectiveChroma);
    gl.uniform1i(glUniforms.enableLens, state.enableLens ? 1 : 0);
    gl.uniform1i(glUniforms.enableChroma, state.enableChroma ? 1 : 0);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  // --------------------------------------------------------------------------
  // 2D LINE SEGMENT INTERSECTION DETECTION
  // --------------------------------------------------------------------------
  function checkLineIntersection(x1, y1, x2, y2, x3, y3, x4, y4) {
    const denom = (y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1);
    if (Math.abs(denom) < 0.001) return null;

    const ua = ((x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3)) / denom;
    const ub = ((x2 - x1) * (y1 - y3) - (y2 - y1) * (x1 - x3)) / denom;

    if (ua >= 0.0 && ua <= 1.0 && ub >= 0.0 && ub <= 1.0) {
      return {
        x: x1 + ua * (x2 - x1),
        y: y1 + ua * (y2 - y1)
      };
    }
    return null;
  }

  // --------------------------------------------------------------------------
  // --------------------------------------------------------------------------
  // PROCEDURAL BOTANICAL FLOWER GENERATOR (DISTINCT PETALS & PROMINENT FOLIAGE)
  // --------------------------------------------------------------------------
  /**
   * Generates a procedural blossom with authentic botanical petal architecture:
   * - Deep indentations and negative space between petals (never plain circles!)
   * - Distinct multi-tone botanical leaves (foliage) branching out between petals
   * - 4 distinct procedural species for crossing blossoms + Colossal Emperor Mandala for clicks
   */
  function generateProceduralFlowerStructure(isExtraHuge, glyphStyle, chosenPreset = 'all') {
    const nodes = [];
    const isClassic = true;

    const SPECIES_LIST = ['sakura', 'daisy', 'peony', 'lotus', 'sunburst', 'camellia', 'carnation', 'orchid'];
    let speciesKey;
    if (chosenPreset && chosenPreset !== 'all' && SPECIES_LIST.includes(chosenPreset)) {
      speciesKey = chosenPreset;
    } else {
      speciesKey = SPECIES_LIST[Math.floor(Math.random() * SPECIES_LIST.length)];
    }

    const maxR = isExtraHuge ? (200 + Math.random() * 40) : (90 + Math.random() * 25);
    const coreR = (speciesKey === 'sunburst')
      ? maxR * (isExtraHuge ? 0.28 : 0.24)
      : (speciesKey === 'daisy' ? maxR * 0.18 : maxR * (isExtraHuge ? 0.12 : 0.15));
    const baseRot = Math.random() * Math.PI * 2;

    // ------------------------------------------------------------------------
    // 1. DISTINCT FLOWER LEAVES (FOLIAGE SPROUTING FROM BASE / BETWEEN PETALS)
    // ------------------------------------------------------------------------
    let numLeaves = 3;
    if (isExtraHuge) numLeaves = 6;
    else if (speciesKey === 'sunburst' || speciesKey === 'daisy' || speciesKey === 'camellia') numLeaves = 4;
    else if (speciesKey === 'orchid' || speciesKey === 'carnation') numLeaves = 3;

    const leafRot = baseRot + Math.PI / (numLeaves * 1.5);

    for (let l = 0; l < numLeaves; l++) {
      const leafAngle = leafRot + (l / numLeaves) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
      const leafLen = maxR * (1.10 + Math.random() * 0.22);
      const leafCurl = (0.20 + Math.random() * 0.15) * (l % 2 === 0 ? 1 : -1);
      const maxBladeW = maxR * (isExtraHuge ? 0.24 : 0.28);

      const leafSteps = isExtraHuge ? 14 : 10;
      for (let s = 0; s < leafSteps; s++) {
        const u = s / (leafSteps - 1); // 0.0 (near core) to 1.0 (leaf tip)
        const curR = coreR * 0.7 + u * (leafLen - coreR * 0.7);
        const curAng = leafAngle + leafCurl * Math.pow(u, 1.3);

        // Central leaf vein / spine
        const sx = Math.cos(curAng) * curR;
        const sy = Math.sin(curAng) * curR * 0.88;

        const deg = (Math.abs(curAng * 180 / Math.PI)) % 180;
        const spineChar = (deg < 25 || deg > 155) ? '-' : (deg >= 65 && deg <= 115 ? '|' : (Math.sin(curAng) * Math.cos(curAng) < 0 ? '/' : '\\'));

        nodes.push({
          dx: sx,
          dy: sy,
          char: spineChar,
          role: 'leaf_spine',
          u: u,
          wFrac: 0,
          minGrowth: 0.02 + u * 0.28 // Leaves unfurl first!
        });

        // Flanking leaf blade ribs & serrated margins
        const bladeW = maxBladeW * Math.pow(Math.sin(u * Math.PI), 0.82);
        const perpAng = curAng + Math.PI / 2;
        const wSteps = Math.max(0, Math.floor(bladeW / 4.8));

        for (let w = 1; w <= wSteps; w++) {
          const offsetDist = (w / wSteps) * bladeW;
          const isMargin = (w === wSteps);

          for (const side of [-1, 1]) {
            const bx = sx + Math.cos(perpAng) * offsetDist * side;
            const by = sy + Math.sin(perpAng) * offsetDist * side * 0.88;

            let bladeChar;
            if (isMargin) bladeChar = (side > 0 ? '>' : '<');
            else bladeChar = (w % 2 === 0 ? '~' : '.');

            nodes.push({
              dx: bx,
              dy: by,
              char: bladeChar,
              role: isMargin ? 'leaf_edge' : 'leaf_blade',
              u: u,
              wFrac: offsetDist / bladeW,
              minGrowth: 0.04 + u * 0.32
            });
          }
        }

        // Leaf apex tip
        if (s === leafSteps - 1) {
          const tipX = sx + Math.cos(curAng) * 6;
          const tipY = sy + Math.sin(curAng) * 6 * 0.88;
          nodes.push({
            dx: tipX,
            dy: tipY,
            char: '^',
            role: 'leaf_tip',
            u: 1.0,
            wFrac: 0,
            minGrowth: 0.30
          });
        }
      }
    }

    // ------------------------------------------------------------------------
    // 2. CENTRAL CORE & RADIATING STAMEN (POLLEN BUTTON)
    // ------------------------------------------------------------------------
    // 2. CENTRAL CORE & RADIATING STAMEN (POLLEN BUTTON)
    // ------------------------------------------------------------------------
    const coreChars = ['#', '@', '*', 'O', '0'];
    if (speciesKey === 'sunburst') {
      // Golden disc floret with dense concentric rings (sunflower button)
      const rings = isExtraHuge ? 3 : 2;
      for (let rIdx = 0; rIdx <= rings; rIdx++) {
        if (rIdx === 0) {
          nodes.push({
            dx: 0,
            dy: 0,
            char: '#',
            role: 'core',
            u: 0,
            wFrac: 0,
            minGrowth: 0.08
          });
        } else {
          const ringFrac = rIdx / rings;
          const rDist = coreR * ringFrac;
          const numOnRing = Math.round(rIdx * (isExtraHuge ? 10 : 7));
          for (let i = 0; i < numOnRing; i++) {
            const a = (i / numOnRing) * Math.PI * 2 + rIdx * 0.4;
            nodes.push({
              dx: Math.cos(a) * rDist,
              dy: Math.sin(a) * rDist * 0.88,
              char: coreChars[(i + rIdx) % coreChars.length],
              role: 'stamen',
              u: ringFrac,
              wFrac: 0,
              minGrowth: 0.10 + ringFrac * 0.16
            });
          }
        }
      }
    } else {
      const coreCount = isExtraHuge ? 16 : 8;
      for (let i = 0; i < coreCount; i++) {
        const a = (i / coreCount) * Math.PI * 2;
        const r = (i === 0) ? 0 : (coreR * (i % 2 === 0 ? 0.45 : 0.85));
        nodes.push({
          dx: Math.cos(a) * r,
          dy: Math.sin(a) * r * 0.88,
          char: (i === 0) ? '#' : coreChars[i % coreChars.length],
          role: (i === 0) ? 'core' : 'stamen',
          u: (i === 0) ? 0 : (r / coreR),
          wFrac: 0,
          minGrowth: 0.10 + (r / coreR) * 0.18
        });
      }
    }

    // ------------------------------------------------------------------------
    // 3. PROCEDURAL PETALS WITH UNIQUE BOTANICAL ARCHITECTURE
    // ------------------------------------------------------------------------
    let petalsCfg;
    if (speciesKey === 'sakura') {
      // 5 cleft heart-notched petals
      petalsCfg = [{ count: isExtraHuge ? 10 : 5, len: maxR * 0.94, rot: baseRot, tier: 'outer' }];
    } else if (speciesKey === 'daisy') {
      // 8 slender radiating ray petals
      petalsCfg = [{ count: isExtraHuge ? 16 : 8, len: maxR * 0.96, rot: baseRot, tier: 'outer' }];
    } else if (speciesKey === 'peony') {
      // Dual-tier cupped ruffled petals
      const cnt = isExtraHuge ? 8 : 5;
      petalsCfg = [
        { count: cnt, len: maxR * 0.68, rot: baseRot + Math.PI / cnt, tier: 'inner' },
        { count: cnt, len: maxR, rot: baseRot, tier: 'outer' }
      ];
    } else if (speciesKey === 'lotus') {
      // Water Lily / Lotus: inner cupped star petals + outer radiating spearhead petals
      const innerCount = isExtraHuge ? 6 : 4;
      const outerCount = isExtraHuge ? 12 : 6;
      petalsCfg = [
        { count: innerCount, len: maxR * 0.62, rot: baseRot + Math.PI / innerCount, tier: 'inner' },
        { count: outerCount, len: maxR * 0.98, rot: baseRot, tier: 'outer' }
      ];
    } else if (speciesKey === 'sunburst') {
      // 12 dense radiating ray petals
      petalsCfg = [
        { count: isExtraHuge ? 18 : 12, len: maxR * 0.95, rot: baseRot, tier: 'outer' }
      ];
    } else if (speciesKey === 'camellia') {
      // 3 concentric alternating tiers (Mandala)
      petalsCfg = [
        { count: isExtraHuge ? 6 : 4, len: maxR * 0.46, rot: baseRot, tier: 'inner' },
        { count: isExtraHuge ? 8 : 6, len: maxR * 0.74, rot: baseRot + Math.PI / 6, tier: 'mid' },
        { count: isExtraHuge ? 10 : 8, len: maxR, rot: baseRot + Math.PI / 8, tier: 'outer' }
      ];
    } else if (speciesKey === 'carnation') {
      // 7 serrated zigzag-edged petals with inner layer
      petalsCfg = [
        { count: isExtraHuge ? 6 : 3, len: maxR * 0.60, rot: baseRot + Math.PI / 6, tier: 'inner' },
        { count: isExtraHuge ? 10 : 7, len: maxR * 0.94, rot: baseRot, tier: 'outer' }
      ];
    } else if (speciesKey === 'orchid') {
      // Botanical Orchid: 3 crest sepals, 2 lateral wings, 1 ruffled labellum lip
      petalsCfg = [
        { count: 3, len: maxR * 0.95, rot: baseRot, tier: 'outer' },
        { count: 2, len: maxR * 0.82, rot: baseRot + Math.PI * 0.55, tier: 'mid' },
        { count: 1, len: maxR * 1.05, rot: baseRot + Math.PI, tier: 'lip' }
      ];
    } else {
      // Default fallback: Lotus
      petalsCfg = [{ count: 6, len: maxR * 0.95, rot: baseRot, tier: 'outer' }];
    }

    for (const tierData of petalsCfg) {
      const pCount = tierData.count;
      const pLen = tierData.len;
      const pRot = tierData.rot;
      const isInner = (tierData.tier === 'inner');
      const isMid = (tierData.tier === 'mid');
      const isLip = (tierData.tier === 'lip');

      for (let p = 0; p < pCount; p++) {
        const pAxis = pRot + (p / pCount) * Math.PI * 2;
        const rSteps = isExtraHuge ? 14 : 10;

        for (let rs = 0; rs < rSteps; rs++) {
          const u = rs / (rSteps - 1); // 0 to 1 along petal
          const curR = coreR * 0.9 + u * (pLen - coreR * 0.9);

          // Negative space indentations between petals (with botanical labellum apron for orchid)
          let secHalf;
          if (isLip) {
            secHalf = (Math.PI / 5) * 0.70; // Natural proportional orchid labellum
          } else {
            let secScale = 0.52;
            if (speciesKey === 'daisy' || speciesKey === 'sunburst') secScale = 0.44;
            else if (speciesKey === 'lotus') secScale = 0.48;
            else if (isInner) secScale = 0.58;
            else if (isMid) secScale = 0.54;
            secHalf = (Math.PI / pCount) * secScale;
          }

          const wFrac = (speciesKey === 'sakura' && u > 0.8)
            ? Math.pow(Math.sin(u * Math.PI), 0.65)
            : Math.pow(Math.sin(u * Math.PI), 0.75);
          const halfWAng = secHalf * wFrac;

          // Sequential botanical bloom progression by tier
          let tierMinGrowth;
          if (isInner) {
            tierMinGrowth = 0.16 + u * 0.32;
          } else if (isMid || isLip) {
            tierMinGrowth = 0.28 + u * 0.36;
          } else {
            tierMinGrowth = 0.42 + u * 0.48;
          }

          // Petal central spine / vein
          const px = Math.cos(pAxis) * curR;
          const py = Math.sin(pAxis) * curR * 0.88;
          const spineChar = (u < 0.25) ? '*' : (isInner ? 'o' : '|');

          nodes.push({
            dx: px,
            dy: py,
            char: spineChar,
            role: 'petal_spine',
            u: u,
            wFrac: 0,
            pIdx: p,
            tier: tierData.tier,
            minGrowth: tierMinGrowth
          });

          // Petal lateral width sampling
          const arcW = curR * halfWAng;
          const wSteps = Math.max(0, Math.floor(arcW / 4.5));

          for (let w = 1; w <= wSteps; w++) {
            const angOff = (w / wSteps) * halfWAng;
            const isEdge = (w === wSteps);

            for (const side of [-1, 1]) {
              const curAng = pAxis + angOff * side;
              const bx = Math.cos(curAng) * curR;
              const by = Math.sin(curAng) * curR * 0.88;

              let petalChar;
              if (isEdge) petalChar = (side > 0 ? ')' : '(');
              else petalChar = (w % 2 === 0 ? '*' : '%');

              nodes.push({
                dx: bx,
                dy: by,
                char: petalChar,
                role: isEdge ? 'petal_edge' : 'petal_blade',
                u: u,
                wFrac: w / wSteps,
                pIdx: p,
                tier: tierData.tier,
                minGrowth: tierMinGrowth + (w / wSteps) * 0.04
              });
            }
          }

          // Petal tip apex
          if (rs === rSteps - 1) {
            let tipMinGrowth;
            if (isInner) tipMinGrowth = 0.50;
            else if (isMid || isLip) tipMinGrowth = 0.66;
            else tipMinGrowth = 0.92;

            if (speciesKey === 'sakura') {
              // Sakura cleft: dual distinct tip lobes with a center notch!
              for (const lobeSide of [-1, 1]) {
                const lobeAng = pAxis + secHalf * 0.38 * lobeSide;
                const lobeX = Math.cos(lobeAng) * (curR + 4);
                const lobeY = Math.sin(lobeAng) * (curR + 4) * 0.88;
                nodes.push({
                  dx: lobeX,
                  dy: lobeY,
                  char: '^',
                  role: 'petal_tip',
                  u: 1.0,
                  wFrac: 0,
                  pIdx: p,
                  tier: tierData.tier,
                  minGrowth: tipMinGrowth
                });
              }
            } else {
              // Sculptured tip
              const tipX = Math.cos(pAxis) * (curR + 4);
              const tipY = Math.sin(pAxis) * (curR + 4) * 0.88;
              nodes.push({
                dx: tipX,
                dy: tipY,
                char: '^',
                role: 'petal_tip',
                u: 1.0,
                wFrac: 0,
                pIdx: p,
                tier: tierData.tier,
                minGrowth: tipMinGrowth
              });
            }
          }
        }
      }
    }

    return { nodes, maxR, species: speciesKey };
  }

  // --------------------------------------------------------------------------
  // ENTITY: PROCEDURAL CROSSING FLOWER (3X BIGGER, DELIBERATE BLOOM)
  // --------------------------------------------------------------------------
  class ProceduralFlower {
    constructor(cx, cy, isExtraHuge = false) {
      this.cx = cx;
      this.cy = cy;
      this.isExtraHuge = isExtraHuge;
      this.growth = 0.0;
      this.age = 0;

      // DYNAMIC & RESPONSIVE BOTANICAL LIFECYCLE:
      // Crossing flower blooms in ~2.6s; Extra huge click flower blooms in ~4.2s!
      this.bloomDuration = isExtraHuge ? 4.2 : 2.6;
      this.witherDuration = isExtraHuge ? 3.0 : 2.0; // Swift clean reverse unbloom
      this.lingerDuration = Math.max(2.5, Math.min(state.trailPersistence * 0.35, 7.5));
      this.state = 'blooming'; // 'blooming' -> 'lingering' -> 'withering' -> 'dead'
      this.lingerTimer = 0.0;
      this.isDead = false;
      this.isDetached = false;
      this.driftPhase = Math.random() * Math.PI * 2;
      this.driftSpeed = 0.5 + Math.random() * 0.3;

      // Inter-flower spatial crowding dynamics
      this.crowdPushX = 0.0;
      this.crowdPushY = 0.0;

      // Generate unique procedural structure according to chosen shape preset
      const struct = generateProceduralFlowerStructure(isExtraHuge, state.glyphStyle, state.flowerShapePreset);
      this.species = struct.species;
      this.nodes = struct.nodes;
      this.maxR = struct.maxR;

      // Initialize per-node radial metrics & elastic spring state
      for (const node of this.nodes) {
        node.r = Math.hypot(node.dx, node.dy);
        node.fr = Math.min(1.0, node.r / this.maxR); // 0.0 at center, 1.0 at outer tips
        node.dispX = 0.0;
        node.dispY = 0.0;
        node.vx = 0.0;
        node.vy = 0.0;
      }

      this.detachedPetals = [];

      // Select unique flower color scheme and apply multi-tone intra-flower variegation
      this.assignColors(state.theme);
    }

    assignColors(palette) {
      const themes = palette.flowerThemes;
      const baseTheme = themes[Math.floor(Math.random() * themes.length)] || themes[0];

      // Inter-flower chromatic individuality: subtle organic shift (+/- 14 deg hue, +/- 8% sat, +/- 6% light)
      const hueJitter = (Math.random() - 0.5) * 28;
      const satJitter = (Math.random() - 0.5) * 0.16;
      const lightJitter = (Math.random() - 0.5) * 0.12;

      this.colors = {
        name: baseTheme.name || 'Botanical Bloom',
        core: adjustHsl(baseTheme.core, hueJitter * 0.4, satJitter, lightJitter),
        stamen: adjustHsl(baseTheme.stamen, hueJitter * 0.3, satJitter, lightJitter + 0.02),
        pollen: adjustHsl(baseTheme.pollen || '#fef08a', hueJitter * 0.2, satJitter, lightJitter + 0.05),
        throat: adjustHsl(baseTheme.throat || baseTheme.core, hueJitter, satJitter, lightJitter - 0.04),
        mid: adjustHsl(baseTheme.mid, hueJitter, satJitter, lightJitter),
        inner: adjustHsl(baseTheme.inner, hueJitter, satJitter, lightJitter + 0.04),
        outer: adjustHsl(baseTheme.outer, hueJitter, satJitter, lightJitter - 0.03),
        halo: adjustHsl(baseTheme.halo, hueJitter, satJitter, lightJitter + 0.08),
        margin: adjustHsl(baseTheme.margin || baseTheme.outer, hueJitter + 8, satJitter + 0.1, lightJitter - 0.06),
        leafSpine: (palette.leaves && palette.leaves.length >= 8) ? palette.leaves[7] : '#14532d',
        leafBlade: (palette.leaves && palette.leaves.length >= 5) ? palette.leaves[4] : '#22c55e',
        leafEdge: (palette.leaves && palette.leaves.length >= 3) ? palette.leaves[2] : '#86efac',
        leafTip: (palette.leaves && palette.leaves.length >= 1) ? palette.leaves[0] : '#ecfccb'
      };

      // Multi-tone intra-flower variegation: resolve exact character color for each node
      for (const node of this.nodes) {
        const u = (node.u !== undefined) ? node.u : 0.5;
        const wFrac = (node.wFrac !== undefined) ? node.wFrac : 0.0;
        const pIdx = node.pIdx || 0;
        const isInner = (node.tier === 'inner');

        let col;
        if (node.role === 'leaf_spine') {
          col = blendColors(this.colors.leafSpine, this.colors.leafBlade, u * 0.35);
        } else if (node.role === 'leaf_blade') {
          const bladeBase = blendColors(this.colors.leafSpine, this.colors.leafBlade, 0.4 + u * 0.5);
          col = blendColors(bladeBase, this.colors.leafEdge, wFrac * 0.45);
        } else if (node.role === 'leaf_edge') {
          col = blendColors(this.colors.leafEdge, this.colors.leafTip, u * 0.5);
        } else if (node.role === 'leaf_tip') {
          col = this.colors.leafTip;
        } else if (node.role === 'core') {
          col = this.colors.core;
        } else if (node.role === 'stamen') {
          col = (u > 0.6) ? this.colors.pollen : this.colors.stamen;
        } else if (node.role && node.role.startsWith('petal')) {
          // 1. Longitudinal petal gradient along length u (0 base -> 1 tip)
          let targetBody;
          if (node.tier === 'inner') targetBody = this.colors.inner;
          else if (node.tier === 'mid') targetBody = this.colors.mid;
          else if (node.tier === 'lip') targetBody = this.colors.throat || this.colors.inner;
          else targetBody = this.colors.outer;

          let petalBase;
          if (u < 0.25) {
            petalBase = blendColors(this.colors.throat, this.colors.mid, u / 0.25);
          } else if (u < 0.75) {
            petalBase = blendColors(this.colors.mid, targetBody, (u - 0.25) / 0.50);
          } else {
            petalBase = blendColors(targetBody, this.colors.halo, (u - 0.75) / 0.25);
          }

          // 2. Lateral margin & vein accents (Picotee edging)
          if (node.role === 'petal_edge') {
            petalBase = blendColors(petalBase, this.colors.margin, 0.75);
          } else if (node.role === 'petal_spine') {
            petalBase = blendColors(petalBase, this.colors.mid, 0.35);
          } else if (node.role === 'petal_tip') {
            petalBase = this.colors.halo;
          }

          // 3. Petal-to-petal alternation: subtle depth between adjacent petals
          const altHue = (pIdx % 2 === 0) ? 6 : -6;
          const altLight = (pIdx % 2 === 0) ? 0.02 : -0.02;
          let tierLight = 0.0;
          if (node.tier === 'inner') tierLight = 0.06;
          else if (node.tier === 'mid' || node.tier === 'lip') tierLight = 0.03;

          col = adjustHsl(petalBase, altHue, 0, altLight + tierLight);
        } else {
          col = this.colors.outer;
        }

        node.color = col;
      }
    }

    detachAndBlowAway(blowDirX, blowDirY, blowSpeed) {
      if (this.isDetached || this.state === 'detached' || this.isDead) return;

      this.isDetached = true;
      this.state = 'detached';
      this.detachedPetals = [];

      let dirX = blowDirX;
      let dirY = blowDirY;
      const dirLen = Math.hypot(dirX, dirY);
      if (dirLen < 0.01) {
        dirX = (Math.random() - 0.5) * 2;
        dirY = -1.0;
      } else {
        dirX /= dirLen;
        dirY /= dirLen;
      }

      // Convert visible nodes into detached flying particles
      const driftChunk = 3.0;
      const rawDriftX = Math.sin(state.time * this.driftSpeed + this.driftPhase) * 5.0;
      const rawDriftY = Math.cos(state.time * (this.driftSpeed * 0.8) + this.driftPhase) * 3.5;
      const driftX = Math.round(rawDriftX / driftChunk) * driftChunk;
      const driftY = Math.round(rawDriftY / driftChunk) * driftChunk;

      for (const node of this.nodes) {
        if (this.growth >= node.minGrowth) {
          const crowdScale = Math.pow(node.fr, 1.25);
          const px = Math.round(this.cx + node.dx + driftX + (node.dispX || 0) + (this.crowdPushX || 0) * crowdScale);
          const py = Math.round(this.cy + node.dy + driftY + (node.dispY || 0) + (this.crowdPushY || 0) * crowdScale);

          const rFrac = (node.fr !== undefined) ? node.fr : 0.5;
          const scatterSpeed = 80.0 + Math.min(260.0, blowSpeed * 4.8) + Math.random() * 95.0;

          const spreadAng = (Math.random() - 0.5) * 1.35;
          const cosS = Math.cos(spreadAng);
          const sinS = Math.sin(spreadAng);
          const vx = (dirX * cosS - dirY * sinS) * scatterSpeed;
          const vy = (dirX * sinS + dirY * cosS) * scatterSpeed - (20.0 + Math.random() * 32.0);

          // Staggered reverse-order disappearance: outer tips vanish first, inner core last
          const stagger = (1.0 - rFrac) * 1.05;
          const maxLife = 0.85 + stagger + Math.random() * 0.45;

          this.detachedPetals.push({
            x: px,
            y: py,
            vx: vx,
            vy: vy,
            char: node.char,
            color: node.color || this.colors.outer || '#ffffff',
            life: 0.0,
            maxLife: maxLife,
            flutterPhase: Math.random() * Math.PI * 2,
            flutterFreq: 4.5 + Math.random() * 4.5,
            flutterAmp: 14.0 + Math.random() * 18.0
          });
        }
      }

      // Empty attached flower nodes and clear growth so the flower can NEVER re-appear at center
      this.nodes = [];
      this.growth = 0.0;
    }

    update(dt, allFlowers = [], allRipples = []) {
      // 0. DETACHED BLOWING AWAY STATE (SCATTERING & FLYING PETALS IN THE WIND)
      if (this.isDetached || this.state === 'detached') {
        this.age += dt;
        let aliveCount = 0;

        for (const p of this.detachedPetals) {
          p.life += dt;
          if (p.life < p.maxLife) {
            aliveCount++;
            p.x += p.vx * dt;
            p.y += p.vy * dt;

            const drag = Math.pow(0.86, dt * 16);
            p.vx *= drag;
            p.vy *= drag;

            p.x += Math.sin(state.time * p.flutterFreq + p.flutterPhase) * p.flutterAmp * dt;
            p.y += Math.cos(state.time * (p.flutterFreq * 0.8) + p.flutterPhase) * (p.flutterAmp * 0.4) * dt;

            // Audio acoustic lift: deep bass creates upward acoustic levitation and flutter
            if (state.enableAudioReact && audioState.bass > 0.05) {
              p.y -= audioState.bass * 38.0 * dt;
              p.x += Math.sin(state.time * 7.0 + p.flutterPhase) * audioState.bass * 28.0 * dt;
            }

            p.vy += 16.0 * dt; // Gentle float down
          }
        }

        if (aliveCount === 0) {
          this.state = 'dead';
          this.isDead = true;
          this.detachedPetals = [];
        }
        return;
      }

      this.age += dt;

      // 3-Stage Lifecycle: Blooming -> Lingering -> Reverse Disappearance
      if (this.state === 'blooming') {
        this.growth += dt / this.bloomDuration;
        if (this.growth >= 1.0) {
          this.growth = 1.0;
          this.state = 'lingering';
          this.lingerTimer = 0.0;
        }
      } else if (this.state === 'lingering') {
        this.lingerTimer += dt;
        if (this.lingerTimer >= this.lingerDuration) {
          this.state = 'withering';
        }
      } else if (this.state === 'withering') {
        // Disappear in reverse order of appearance:
        // Petal tips & outer edges disappear first, inner petals next, core/stamen, and leaves last!
        this.growth -= dt / this.witherDuration;
        if (this.growth <= 0.0) {
          this.growth = 0.0;
          this.state = 'dead';
          this.isDead = true;
        }
      }

      // ----------------------------------------------------------------------
      // 1. FLOWER-ON-FLOWER BOTANICAL INTERACTION
      // ----------------------------------------------------------------------
      this.breathePulse = Math.max(0, this.breathePulse - dt * 1.2);
      this.crowdPushX = 0;
      this.crowdPushY = 0;

      for (const other of allFlowers) {
        if (other === this || other.isDead || other.isDetached || other.state === 'detached') continue;
        const fdx = this.cx - other.cx;
        const fdy = this.cy - other.cy;
        const fdist = Math.hypot(fdx, fdy);
        const crowdDist = (this.maxR + other.maxR) * 0.95;

        if (fdist < crowdDist && fdist > 1.0) {
          // Mutual drift phase synchronization: flowers sway together like a living meadow
          this.driftPhase += Math.sin(other.driftPhase - this.driftPhase) * 0.45 * dt;

          // Sympathetic bloom wave: if neighboring flower is actively blooming, trigger petal flutter
          if (other.growth < 1.0) {
            const waveStrength = (1.0 - other.growth) * (1.0 - fdist / crowdDist) * 0.06;
            this.breathePulse = Math.min(0.22, this.breathePulse + waveStrength);
          }

          // Spatial crowding avoidance: facing petals gently lean away so they don't clip harshly
          const crowdRatio = (1.0 - fdist / crowdDist);
          const pushMag = crowdRatio * 14.0;
          this.crowdPushX += (fdx / fdist) * pushMag;
          this.crowdPushY += (fdy / fdist) * pushMag;
        }
      }

      // ----------------------------------------------------------------------
      // 2. KINETIC BLOW INTERACTION & DETACHMENT TRIGGER
      // ----------------------------------------------------------------------
      const distToCenter = Math.hypot(mouse.x - this.cx, mouse.y - this.cy);
      const captureR = Math.max(this.maxR * 1.15, 65) + 40;
      const isMouseNear = (distToCenter < captureR + 180);

      // Kinetic air wind from recent cursor motion (decays to 0 when stationary)
      const timeSinceMove = Date.now() - mouse.lastMoveTime;
      const isRecentlyMoved = (timeSinceMove < 320);
      const windSpeed = isRecentlyMoved ? mouse.speed : 0;

      // DETACHMENT GUARDS:
      // Flowers must be mature (bloomed or withering) before they can detach and scatter in the wind!
      // This prevents the user's cursor or the flower's own spawn ripple from destroying newborn crossing buds.
      const isMatureForBlow = (this.growth >= 0.65 || this.state === 'lingering' || this.state === 'withering');

      if (isMatureForBlow && this.age > 0.5 && isMouseNear && windSpeed > 1.0 && distToCenter < captureR) {
        const swipeX = mouse.vx || 0;
        const swipeY = mouse.vy || 0;
        const swipeLen = Math.hypot(swipeX, swipeY) || 1.0;
        this.detachAndBlowAway(swipeX / swipeLen, swipeY / swipeLen, windSpeed);
        return;
      }

      // SHOCKWAVE DETACHMENT TRIGGER: A strong ripple from nearby clicks/crossings blows mature flowers away
      if (isMatureForBlow && this.age > 0.5 && allRipples && allRipples.length > 0) {
        for (const rip of allRipples) {
          if (rip.isDead) continue;
          const rdist = Math.hypot(this.cx - rip.x, this.cy - rip.y);
          // Never blow away from own birth epicenter (rdist > 35)
          if (rdist > 35 && rdist < rip.maxRadius * 0.70 && Math.abs(rdist - rip.radius) < 30) {
            const dirX = (this.cx - rip.x) / (rdist + 0.1);
            const dirY = (this.cy - rip.y) / (rdist + 0.1);
            this.detachAndBlowAway(dirX, dirY, 35.0);
            return;
          }
        }
      }

      // Spring constants (snappy harmonic oscillator returning crisply to natural (0,0) rest)
      const k = 72.0; // Responsive spring stiffness (snappy dynamic response)
      const c = 9.2;  // Tuned damping factor (natural rebound without sluggishness)
      const blowRadius = Math.max(220, this.maxR * 1.35); // Aerodynamic blast radius

      for (const node of this.nodes) {
        let blowForceX = 0;
        let blowForceY = 0;

        // Center is firmly anchored: node.fr is 0 at center (0 blow), 1 at tips (full blow)
        if (node.fr > 0.02) {
          const radialScale = Math.pow(node.fr, 1.35);
          const wx = this.cx + node.dx;
          const wy = this.cy + node.dy;

          // A. CURSOR MOTION GUST (DYNAMIC BLOW OF WIND)
          if (isMouseNear && windSpeed > 0.4) {
            const mdx = wx - mouse.x;
            const mdy = wy - mouse.y;
            const mdist = Math.hypot(mdx, mdy);

            if (mdist < blowRadius) {
              const prox = 1.0 - (mdist / blowRadius);
              const proxWeight = prox * prox;

              // Blow direction: combines cursor forward swipe wake (65%) with outward displacement puff (35%)
              const swipeX = mouse.vx / (windSpeed || 1);
              const swipeY = mouse.vy / (windSpeed || 1);
              const puffX = mdx / (mdist + 0.1);
              const puffY = mdy / (mdist + 0.1);

              const blowDirX = swipeX * 0.65 + puffX * 0.35;
              const blowDirY = swipeY * 0.65 + puffY * 0.35;
              const blowLen = Math.hypot(blowDirX, blowDirY) || 1.0;

              // Dynamic gust impulse: punchy kinetic force proportional to swipe speed and proximity
              const gustMagnitude = proxWeight * (28.0 + Math.min(160.0, windSpeed) * 3.2) * radialScale * 35.0;

              blowForceX += (blowDirX / blowLen) * gustMagnitude;
              blowForceY += (blowDirY / blowLen) * gustMagnitude;
            }
          }

          // B. SHOCKWAVE AIR BLAST (EXPANDING RIPPLE FROM CLICKS & CROSSINGS)
          if (allRipples && allRipples.length > 0) {
            for (const rip of allRipples) {
              if (rip.isDead) continue;
              const rdx = wx - rip.x;
              const rdy = wy - rip.y;
              const rdist = Math.hypot(rdx, rdy);
              const ringDelta = Math.abs(rdist - rip.radius);

              if (ringDelta < 32 && rdist > 2) {
                const waveProx = 1.0 - (ringDelta / 32);
                const waveStrength = (waveProx * waveProx) * (1.0 - rip.radius / rip.maxRadius) * 680.0 * radialScale;
                blowForceX += (rdx / rdist) * waveStrength;
                blowForceY += (rdy / rdist) * waveStrength;
              }
            }
          }
        }

        // Sub-stepping guarantees unconditional numerical stability at retro framerates (even 2, 4, 8 FPS!)
        const subSteps = Math.max(1, Math.ceil(dt / 0.04));
        const subDt = dt / subSteps;
        for (let s = 0; s < subSteps; s++) {
          // REST TARGET IS STRICTLY (0, 0): Petals deflect from the blow, then flutter back to rest!
          const accX = -node.dispX * k - node.vx * c + blowForceX;
          const accY = -node.dispY * k - node.vy * c + blowForceY;

          node.vx += accX * subDt;
          node.vy += accY * subDt;
          node.dispX += node.vx * subDt;
          node.dispY += node.vy * subDt;
        }

        // Safety clamp: ensures petal tips stay physically attached to the flower blossom
        const maxDeflect = this.maxR * 0.48;
        const curDeflect = Math.hypot(node.dispX, node.dispY);
        if (curDeflect > maxDeflect) {
          const scale = maxDeflect / curDeflect;
          node.dispX *= scale;
          node.dispY *= scale;
        }
      }
    }

    renderGlow(ctx) {
      if (!state.enableFlowerGlow || this.isDead || this.isDetached || this.state === 'detached' || this.growth < 0.04) return;

      const driftChunk = 3.0;
      const rawDriftX = Math.sin(state.time * this.driftSpeed + this.driftPhase) * 5.0;
      const rawDriftY = Math.cos(state.time * (this.driftSpeed * 0.8) + this.driftPhase) * 3.5;
      const gx = Math.round(this.cx + Math.round(rawDriftX / driftChunk) * driftChunk);
      const gy = Math.round(this.cy + Math.round(rawDriftY / driftChunk) * driftChunk);

      // Smooth radial underglow (Zero noise, pure luminous radiance)
      const growthFrac = Math.pow(this.growth, 0.75);
      const audioPulse = (state.enableAudioReact ? (audioState.bass * 0.45 + audioState.beat * 0.35) : 0.0);
      const baseR = this.maxR * (0.40 + 0.75 * growthFrac) * (1.0 + audioPulse * 0.28);
      const glowIntensity = (state.flowerGlowIntensity !== undefined ? state.flowerGlowIntensity : 0.70) *
                            Math.min(1.0, this.growth * 1.3) * (1.0 + audioPulse * 0.85);

      if (baseR < 4 || glowIntensity <= 0.01) return;

      const coreCol = this.colors.core || this.colors.stamen || '#f59e0b';
      const midCol = this.colors.mid || this.colors.inner || '#f472b6';
      const outerCol = this.colors.outer || '#ec4899';

      const glowR = Math.max(16, baseR * 1.50);

      ctx.save();
      // 'screen' composite produces an optical, luminous radiance over the dark background
      ctx.globalCompositeOperation = 'screen';

      // Pure Silky Smooth Chromatic Radial Glow (Zero noise, zero grain, pure optical bloom)
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, glowR);
      grad.addColorStop(0.00, hexToRgba(coreCol, 0.52 * glowIntensity));
      grad.addColorStop(0.20, hexToRgba(coreCol, 0.38 * glowIntensity));
      grad.addColorStop(0.48, hexToRgba(midCol, 0.20 * glowIntensity));
      grad.addColorStop(0.75, hexToRgba(outerCol, 0.07 * glowIntensity));
      grad.addColorStop(0.92, hexToRgba(outerCol, 0.015 * glowIntensity));
      grad.addColorStop(1.00, hexToRgba(outerCol, 0.0));

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(gx, gy, glowR, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    render(ctx) {
      if (this.isDead) return;

      // DETACHED BLOWING AWAY PETALS (SCATTERING IN THE WIND LIKE A DANDELION)
      if (this.isDetached || this.state === 'detached') {
        if (!this.detachedPetals || this.detachedPetals.length === 0) return;
        ctx.save();
        // BINARY VISIBILITY: Forbid slow alpha fading. Characters must either be or not be!
        ctx.globalAlpha = 1.0;
        ctx.font = `bold ${state.fontSize}px Consolas, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowBlur = 0; // ZERO BLUR
        const pChunk = 4.0;
        for (const p of this.detachedPetals) {
          if (p.life < p.maxLife && p.x > -60 && p.x < state.width + 60 && p.y > -60 && p.y < state.height + 60) {
            // Chunky retro 4px grid snap for flying particles
            const px = Math.round(p.x / pChunk) * pChunk;
            const py = Math.round(p.y / pChunk) * pChunk;
            ctx.fillStyle = p.color;
            ctx.fillText(p.char, px, py);
          }
        }
        ctx.restore();
        return;
      }

      // If flower is not detached, but has no growth or no nodes, do not render anything
      if (this.growth <= 0.0 || !this.nodes || this.nodes.length === 0) return;

      // CHUNKY RETRO QUANTIZED CHARACTER DRIFT
      const driftChunk = 3.0;
      const rawDriftX = Math.sin(state.time * this.driftSpeed + this.driftPhase) * 5.0;
      const rawDriftY = Math.cos(state.time * (this.driftSpeed * 0.8) + this.driftPhase) * 3.5;
      const driftX = Math.round(rawDriftX / driftChunk) * driftChunk;
      const driftY = Math.round(rawDriftY / driftChunk) * driftChunk;

      ctx.save();
      // BINARY VISIBILITY: Forbid slow alpha fading. Characters must either be or not be!
      ctx.globalAlpha = 1.0;
      ctx.font = `bold ${state.fontSize}px Consolas, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowBlur = 0; // ZERO BLUR

      const deflChunk = 3.0;

      for (const node of this.nodes) {
        // Only render nodes that have been reached by the progressive bloom
        if (this.growth >= node.minGrowth) {
          // Leaf and petal nodes deflect from mouse blow; center stays 100% stationary!
          const crowdScale = Math.pow(node.fr, 1.25);
          const nodeDispX = Math.round((node.dispX || 0) / deflChunk) * deflChunk;
          const nodeDispY = Math.round((node.dispY || 0) / deflChunk) * deflChunk;
          const crowdX = Math.round(((this.crowdPushX || 0) * crowdScale) / deflChunk) * deflChunk;
          const crowdY = Math.round(((this.crowdPushY || 0) * crowdScale) / deflChunk) * deflChunk;

          // NO SCALE CHANGE: node.dx and node.dy are never multiplied by a pulsating scale factor!
          const px = Math.round(this.cx + node.dx + driftX + nodeDispX + crowdX);
          const py = Math.round(this.cy + node.dy + driftY + nodeDispY + crowdY);

          // Fast direct multi-tone variegated color: zero allocation in frame loop
          ctx.fillStyle = node.color || this.colors.outer || '#ffffff';
          ctx.fillText(node.char, px, py);
        }
      }

      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // ENTITY: HIGH-RESOLUTION VINE SPROUTING LEAVES (FINE 8.5px GRID)
  // --------------------------------------------------------------------------
  class HighResVine {
    constructor(isAmbient = false) {
      this.isAmbient = isAmbient;
      this.nodes = [];
      this.segments = []; // { x1, y1, x2, y2, id }
      this.age = 0;
      // Stagger maxAge with a micro-random variance so separate vines never hit expiration at the exact same millisecond
      const baseAge = isAmbient ? (state.trailPersistence * 1.6) : state.trailPersistence;
      this.maxAge = baseAge + (Math.random() - 0.5) * Math.min(2.5, baseAge * 0.20);
      this.alpha = isAmbient ? 0.38 : 1.0; // Dimmer ambient vines!
      this.isDead = false;
      this.isDetached = false;
      this.driftPhase = Math.random() * Math.PI * 2;
      this.recedeTimer = 0.0;
      this.nextRecedeDelay = (isAmbient ? 0.09 : 0.055) + (Math.random() - 0.5) * 0.03;
    }

    addSegment(x1, y1, x2, y2) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const angle = Math.atan2(dy, dx);

      this.segments.push({ x1, y1, x2, y2, id: this.segments.length });

      // Slope glyph
      let stemChar;
      const deg = Math.abs((angle * 180) / Math.PI) % 180;
      if (deg < 25 || deg > 155) stemChar = '-';
      else if (deg >= 65 && deg <= 115) stemChar = '|';
      else if (dy * dx > 0) stemChar = '\\';
      else stemChar = '/';

      // Multi-tone stem gradient along vine length
      const palette = state.theme;
      const colorIdx = Math.min(palette.stems.length - 1, Math.floor(this.nodes.length / 5));
      const stemColor = palette.stems[colorIdx];

      // Alternating leaves budding along the vine
      const side = (this.nodes.length % 2 === 0) ? 1 : -1;
      const leafAngle = angle + side * (Math.PI / 2.6);
      const leafTargetDist = state.charW * 2.4;

      const targetChar = (side > 0 ? '>~' : '~<');

      const matureLeafCol = palette.leaves[Math.min(palette.leaves.length - 1, 3 + (this.nodes.length % 4))];

      this.nodes.push({
        x: x2,
        y: y2,
        char: stemChar,
        color: stemColor,
        phase: Math.random() * Math.PI * 2,
        hasLeaf: Math.random() < 0.72,
        leafGrowth: 0.0,
        leafAngle: leafAngle,
        leafDist: leafTargetDist,
        leafChar: targetChar,
        leafMatureColor: matureLeafCol,
        microDelay: (Math.random() - 0.5) * 0.025 // Subtle per-character decay variance
      });
    }

    update(dt) {
      this.age += dt;

      // Leaves unfurl deliberately along the stem
      for (const node of this.nodes) {
        if (node.hasLeaf && node.leafGrowth < 1.0) {
          node.leafGrowth = Math.min(1.0, node.leafGrowth + dt * (this.isAmbient ? 0.8 : 1.2));
        }
      }

      // Once maxAge is reached, vine recedes crisp node-by-node from the tail with micro random delays
      if (this.age > this.maxAge) {
        this.recedeTimer = (this.recedeTimer || 0) + dt;
        const targetDelay = (this.nextRecedeDelay || 0.06) + (this.nodes[0] ? (this.nodes[0].microDelay || 0) : 0);

        if (this.recedeTimer >= Math.max(0.02, targetDelay) && this.nodes.length > 0) {
          this.recedeTimer -= Math.max(0.02, targetDelay);
          // Clamp residual timer to avoid multi-character burst deletions in a single dropped frame
          if (this.recedeTimer > 0.05) this.recedeTimer = 0.05;

          // If the tail node has a leaf, shed the leaf first with a micro-delay so leaf and stem don't vanish simultaneously!
          if (this.nodes[0].hasLeaf) {
            this.nodes[0].hasLeaf = false;
            this.nextRecedeDelay = 0.025 + Math.random() * 0.035;
          } else {
            this.nodes.shift();
            if (this.segments.length > 0) this.segments.shift();

            // Next character gets its own randomized micro delay (between ~35ms and ~90ms, with occasional natural organic micro-hesitation)
            const base = this.isAmbient ? 0.09 : 0.055;
            const jitter = (Math.random() - 0.5) * 0.04;
            const hesitation = Math.random() < 0.10 ? (0.03 + Math.random() * 0.04) : 0.0;
            this.nextRecedeDelay = Math.max(0.025, base + jitter + hesitation);
          }
        }
        if (this.nodes.length === 0) {
          this.isDead = true;
        }
      }
    }

    render(ctx) {
      if (this.isDead || this.nodes.length === 0) return;

      ctx.save();
      // Binary existence: full opacity for user trails, fixed ambient opacity for ambient vines (no slow fade)
      ctx.globalAlpha = this.isAmbient ? 0.38 : 1.0;
      ctx.font = `bold ${state.fontSize}px Consolas, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowBlur = 0; // ZERO BLUR

      const palette = state.theme;

      for (const node of this.nodes) {
        const swayAmp = this.isAmbient ? 2.0 : 3.5;
        // Quantized sway locked to retro framerate cadence
        const swayX = Math.round(Math.sin(state.time * 0.8 + node.phase) * swayAmp);
        const swayY = Math.round(Math.cos(state.time * 0.6 + node.phase) * (swayAmp * 0.6));

        // Stem (integer snap to prevent subpixel antialias smoothing)
        ctx.fillStyle = node.color;
        ctx.fillText(node.char, Math.round(node.x + swayX), Math.round(node.y + swayY));

        // Leaves unfurling
        if (node.hasLeaf && node.leafGrowth > 0.08) {
          const curDist = node.leafDist * Math.sin(node.leafGrowth * Math.PI * 0.5);
          const lx = Math.round(node.x + Math.cos(node.leafAngle) * curDist + swayX);
          const ly = Math.round(node.y + Math.sin(node.leafAngle) * curDist + swayY);

          let leafGlyph;
          if (node.leafGrowth < 0.35) {
            leafGlyph = '.';
            ctx.fillStyle = palette.leaves[0];
          } else if (node.leafGrowth < 0.70) {
            leafGlyph = '~';
            ctx.fillStyle = palette.leaves[2];
          } else {
            leafGlyph = node.leafChar;
            ctx.fillStyle = node.leafMatureColor;
          }

          ctx.fillText(leafGlyph, lx, ly);
        }
      }

      ctx.restore();
    }
  }

  function trimExcessVines(vineList, maxCap = 80) {
    if (!vineList || vineList.length <= maxCap) return;
    // Gracefully age out oldest vines so characters recede organically with micro-delays rather than vanishing all at once
    for (let i = 0; i < vineList.length && vineList.length > maxCap; i++) {
      const v = vineList[i];
      if (v && v.age < v.maxAge) {
        v.age = v.maxAge + 0.01;
      }
    }
    // Safety guard only if queue grows uncontrollably
    while (vineList.length > maxCap + 35) {
      vineList.shift();
    }
  }

  // --------------------------------------------------------------------------
  // ENTITY: AMBIENT CREEPER SOURCES (WANDERING SLOW VINES FROM MONITOR EDGES)
  // --------------------------------------------------------------------------
  let lastAmbientBloomTime = 0;

  class AmbientCreeperSource {
    constructor(id, x, y, initialAngle) {
      this.id = id;
      this.startX = x;
      this.startY = y;
      this.x = x;
      this.y = y;
      this.lastSegX = x;
      this.lastSegY = y;
      this.angle = initialAngle;
      this.baseAngle = initialAngle;
      this.speed = 18 + Math.random() * 12; // Slow organic creeping (18-30 px/s)
      this.wanderPhase = Math.random() * Math.PI * 2;
      this.wanderFreq = 0.35 + Math.random() * 0.25;
      this.activeVine = null;
      this.distTraveled = 0;
      this.maxTravelDist = 1100 + Math.random() * 700;
    }

    reset(w, h) {
      const spots = [
        { x: w * 0.15, y: -10, ang: Math.PI * 0.45 },
        { x: w * 0.85, y: h + 10, ang: -Math.PI * 0.55 },
        { x: -10, y: h * 0.65, ang: 0.15 },
        { x: w + 10, y: h * 0.35, ang: Math.PI - 0.15 },
        { x: w * 0.50, y: -10, ang: Math.PI * 0.5 }
      ];
      const spot = spots[this.id % spots.length];
      this.x = spot.x;
      this.y = spot.y;
      this.lastSegX = this.x;
      this.lastSegY = this.y;
      this.angle = spot.ang + (Math.random() - 0.5) * 0.5;
      this.baseAngle = this.angle;
      this.distTraveled = 0;
      this.activeVine = null;
    }

    update(dt, w, h, allVines) {
      // Gentle meandering angle oscillation
      this.wanderPhase += dt * this.wanderFreq;
      const wander = Math.sin(this.wanderPhase) * 0.8;
      this.angle += wander * dt;

      // Soft boundary steering: turn back into screen if approaching edges
      const margin = 80;
      if (this.x < margin) this.angle += (0 - this.angle) * 2.0 * dt;
      else if (this.x > w - margin) this.angle += (Math.PI - this.angle) * 2.0 * dt;
      if (this.y < margin) this.angle += (Math.PI * 0.5 - this.angle) * 2.0 * dt;
      else if (this.y > h - margin) this.angle += (-Math.PI * 0.5 - this.angle) * 2.0 * dt;

      // Sensitive plant behavior: gently steer around mouse cursor if near
      const mdx = this.x - mouse.x;
      const mdy = this.y - mouse.y;
      const mdist = Math.hypot(mdx, mdy);
      if (mdist < 140 && mdist > 1.0) {
        const avoidAng = Math.atan2(mdy, mdx);
        this.angle += (avoidAng - this.angle) * 1.6 * dt;
      }

      // Step forward slowly
      const step = this.speed * dt;
      this.x += Math.cos(this.angle) * step;
      this.y += Math.sin(this.angle) * step;
      this.distTraveled += step;

      if (this.distTraveled > this.maxTravelDist) {
        this.reset(w, h);
        return;
      }

      // Add vine segment every 11px
      const distFromLast = Math.hypot(this.x - this.lastSegX, this.y - this.lastSegY);
      if (distFromLast >= 11) {
        if (!this.activeVine || this.activeVine.nodes.length > 60) {
          this.activeVine = new HighResVine(true); // isAmbient = true!
          allVines.push(this.activeVine);
          trimExcessVines(allVines, 40);
        }

        const x1 = this.lastSegX;
        const y1 = this.lastSegY;
        const x2 = this.x;
        const y2 = this.y;

        // Check intersections with other vines for spontaneous blooming! (Rare, subtle ambient surprise)
        const nowMs = Date.now();
        if (nowMs - lastAmbientBloomTime > 4000) {
          let ambientSpawned = false;
          for (const v of allVines) {
            if (ambientSpawned) break;
            const isCurrent = (v === this.activeVine);
            const limit = isCurrent ? Math.max(0, v.segments.length - 4) : v.segments.length;
            for (let i = 0; i < limit; i++) {
              const seg = v.segments[i];
              const inter = checkLineIntersection(x1, y1, x2, y2, seg.x1, seg.y1, seg.x2, seg.y2);
              if (inter) {
                if (Math.random() < 0.20) {
                  spawnFlower(inter.x, inter.y, false);
                  lastAmbientBloomTime = nowMs;
                  ambientSpawned = true;
                  break;
                }
              }
            }
          }
        }

        this.activeVine.addSegment(x1, y1, x2, y2);
        this.lastSegX = this.x;
        this.lastSegY = this.y;
      }
    }
  }

  // --------------------------------------------------------------------------
  // SHOCKWAVE RIPPLE
  // --------------------------------------------------------------------------
  class SoftRipple {
    constructor(x, y, maxR = 120) {
      this.x = x;
      this.y = y;
      this.radius = 8;
      this.maxRadius = maxR;
      this.isDead = false;
    }

    update(dt) {
      this.radius += dt * 140;
      if (this.radius >= this.maxRadius) this.isDead = true;
    }

    render(ctx) {
      const alpha = 1.0 - this.radius / this.maxRadius;
      ctx.save();
      ctx.font = 'bold 9px Consolas, monospace';
      ctx.fillStyle = state.theme.ripple;
      ctx.globalAlpha = Math.max(0, alpha * 0.7);
      ctx.shadowBlur = 0;

      const rChunk = 4.0;
      const chunkyR = Math.round(this.radius / rChunk) * rChunk;
      const points = 12;
      for (let i = 0; i < points; i++) {
        const theta = (i / points) * Math.PI * 2;
        const rx = Math.round((this.x + Math.cos(theta) * chunkyR) / 2.0) * 2;
        const ry = Math.round((this.y + Math.sin(theta) * (chunkyR * 0.75)) / 2.0) * 2;
        ctx.fillText('·', rx, ry);
      }
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // VOLUMETRIC GOD RAYS (SUNBEAMS & CELESTIAL LIGHT SHAFTS)
  // --------------------------------------------------------------------------
  class GodRaysSystem {
    constructor() {
      this.rays = [
        { angle: 0.72, width: 110, speed: 0.14, phase: 0.0, baseAlpha: 0.10 },
        { angle: 0.67, width: 160, speed: 0.20, phase: 1.8, baseAlpha: 0.14 },
        { angle: 0.76, width: 95,  speed: 0.17, phase: 3.5, baseAlpha: 0.09 },
        { angle: 0.63, width: 200, speed: 0.11, phase: 4.9, baseAlpha: 0.13 },
        { angle: 0.80, width: 130, speed: 0.24, phase: 2.3, baseAlpha: 0.11 },
        { angle: 0.59, width: 180, speed: 0.15, phase: 5.7, baseAlpha: 0.12 }
      ];
      this.motes = [];
      for (let i = 0; i < 55; i++) {
        this.motes.push({
          x: Math.random() * (state.width || 1920),
          y: Math.random() * (state.height || 1080),
          speed: 16 + Math.random() * 26,
          drift: (Math.random() - 0.5) * 10,
          char: ['·', '°', '░', '·', '✧', '⋆', '✦'][Math.floor(Math.random() * 7)],
          alpha: 0.25 + Math.random() * 0.50,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    render(ctx, dt, px = 0, py = 0) {
      if (!state.enableGodRays) return;
      const intensity = (state.godRaysIntensity !== undefined ? state.godRaysIntensity : 0.50);
      if (intensity <= 0.01) return;

      const w = state.width;
      const h = state.height;
      const originX = -w * 0.08 + (px * 28);
      const originY = -h * 0.08 + (py * 18);
      const diagLen = Math.hypot(w, h) * 1.35;

      // Extract bright theme accent for ray color tint
      const rayColor = (state.theme && state.theme.flowerThemes && state.theme.flowerThemes[0])
        ? (state.theme.flowerThemes[0].outer || state.theme.flowerThemes[0].inner)
        : '#ffeaa7';
      const rgb = hexToRgb(rayColor);

      // Dynamic Audio Bass & Beat Surge: Rays flare brightly on deep bass kicks!
      const audioBoost = state.enableAudioReact
        ? (audioState.bass * 1.6 + audioState.beat * 1.2 + audioState.energy * 0.5)
        : 0.0;
      const effIntensity = intensity * (1.0 + audioBoost);

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      // Draw volumetric sweeping light shafts
      for (const r of this.rays) {
        // Dynamic wide sweep across the garden
        const sweep = Math.sin(state.time * r.speed + r.phase) * 0.16;
        const curAngle = r.angle + sweep;
        // Width breathing with audio bass expansion
        const dynWidth = r.width * (1.0 + Math.sin(state.time * 0.6 + r.phase) * 0.22 + (state.enableAudioReact ? audioState.bass * 0.35 : 0.0));
        const pulse = (Math.sin(state.time * 0.9 + r.phase * 1.6) * 0.5 + 0.5);
        const alpha = Math.min(0.48, (r.baseAlpha + pulse * 0.07) * effIntensity);

        const endX = originX + Math.cos(curAngle) * diagLen;
        const endY = originY + Math.sin(curAngle) * diagLen;

        const perpX = -Math.sin(curAngle) * (dynWidth * 0.5);
        const perpY = Math.cos(curAngle) * (dynWidth * 0.5);

        const grad = ctx.createLinearGradient(originX, originY, endX, endY);
        grad.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${(alpha * 1.9).toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.8, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${(alpha * 0.25).toFixed(3)})`);
        grad.addColorStop(1.0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(endX + perpX, endY + perpY);
        ctx.lineTo(endX - perpX, endY - perpY);
        ctx.closePath();
        ctx.fill();
      }

      // Draw floating sunbeam dust motes (accelerating and sparkling on bass hits)
      ctx.font = `${state.fontSize * 0.9}px Consolas, monospace`;
      const bassMoteSpeedMult = 1.0 + (state.enableAudioReact ? audioState.bass * 1.2 : 0.0);
      for (const m of this.motes) {
        m.x += (Math.cos(0.7) * m.speed * bassMoteSpeedMult + m.drift) * dt;
        m.y += (Math.sin(0.7) * m.speed * bassMoteSpeedMult) * dt;
        if (m.x > w + 20 || m.y > h + 20) {
          m.x = Math.random() * w * 0.6 - 20;
          m.y = -10;
        }

        const motePulse = Math.sin(state.time * 2.4 + m.phase) * 0.5 + 0.5;
        const mAlpha = Math.min(0.95, m.alpha * effIntensity * (0.5 + motePulse * 0.5));
        ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${mAlpha.toFixed(3)})`;

        const qx = Math.floor(m.x / state.charW) * state.charW;
        const qy = Math.floor(m.y / state.charH) * state.charH;
        ctx.fillText(m.char, qx, qy);
      }
      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // BIOLUMINESCENT FIREFLIES SYSTEM (DELICATE SPARKS, NON-BLINDING PINPRICKS)
  // --------------------------------------------------------------------------
  class Firefly {
    constructor(x, y) {
      this.x = x !== undefined ? x : Math.random() * (state.width || 1920);
      this.y = y !== undefined ? y : Math.random() * (state.height || 1080);
      this.vx = (Math.random() - 0.5) * 18;
      this.vy = (Math.random() - 0.5) * 18;
      this.glyphs = ['✦', '✧', '⋆', '·', '°', '¤', '*'];
      this.char = this.glyphs[Math.floor(Math.random() * this.glyphs.length)];
      this.phase = Math.random() * Math.PI * 2;
      this.pulseSpeed = 1.2 + Math.random() * 2.0;
      // Delicate, soft halo radius (8-14px, never washes out the screen!)
      this.haloRadius = 8 + Math.random() * 6;
      this.wanderTimer = 0;
      this.wanderTargetX = this.x;
      this.wanderTargetY = this.y;
    }

    update(dt, cursor, matureFlowers) {
      this.wanderTimer -= dt;
      if (this.wanderTimer <= 0) {
        this.wanderTimer = 1.5 + Math.random() * 2.5;
        // Occasionally drawn toward mature blooming flowers
        if (matureFlowers && matureFlowers.length > 0 && Math.random() < 0.65) {
          const fl = matureFlowers[Math.floor(Math.random() * matureFlowers.length)];
          this.wanderTargetX = fl.cx + (Math.random() - 0.5) * 130;
          this.wanderTargetY = fl.cy + (Math.random() - 0.5) * 130;
        } else {
          this.wanderTargetX = Math.random() * state.width;
          this.wanderTargetY = Math.random() * state.height;
        }
      }

      // Gentle steering towards wander target
      const dx = this.wanderTargetX - this.x;
      const dy = this.wanderTargetY - this.y;
      const dist = Math.hypot(dx, dy) || 1;
      this.vx += (dx / dist) * 16 * dt;
      this.vy += (dy / dist) * 16 * dt;

      // Cursor interaction (startled avoidance + cursor wind push)
      if (cursor && cursor.x !== undefined) {
        const cdx = this.x - cursor.x;
        const cdy = this.y - cursor.y;
        const cdist = Math.hypot(cdx, cdy);
        if (cdist < 140 && cdist > 0.01) {
          const force = (1.0 - cdist / 140) * 130;
          this.vx += (cdx / cdist) * force * dt;
          this.vy += (cdy / cdist) * force * dt;
        }
        if (cursor.speed > 8) {
          this.vx += cursor.vx * 0.18;
          this.vy += cursor.vy * 0.18;
        }
      }

      // Audio Bass Velocity Jitter: Bass hits produce acoustic dancing flutter
      if (state.enableAudioReact && audioState.bass > 0.08) {
        this.vx += (Math.random() - 0.5) * audioState.bass * 28.0 * dt;
        this.vy += (Math.random() - 0.5) * audioState.bass * 28.0 * dt;
      }

      // Friction
      this.vx *= 0.94;
      this.vy *= 0.94;

      this.x += this.vx * dt * 2.5;
      this.y += this.vy * dt * 2.5;

      // Screen edge bounce
      if (this.x < 30) { this.x = 30; this.vx = Math.abs(this.vx) * 0.8; }
      if (this.x > state.width - 30) { this.x = state.width - 30; this.vx = -Math.abs(this.vx) * 0.8; }
      if (this.y < 30) { this.y = 30; this.vy = Math.abs(this.vy) * 0.8; }
      if (this.y > state.height - 30) { this.y = state.height - 30; this.vy = -Math.abs(this.vy) * 0.8; }
    }

    render(ctx) {
      // Natural organic pulse + audio reactive brightness
      const basePulse = Math.sin(state.time * this.pulseSpeed + this.phase) * 0.5 + 0.5;
      const audioBoost = state.enableAudioReact ? (audioState.treble * 0.70 + audioState.bass * 0.35) : 0.0;
      const alpha = Math.min(1.0, (0.30 + basePulse * 0.40 + audioBoost));

      // Theme-based bioluminescent color
      const color = (state.theme && state.theme.flowerThemes && state.theme.flowerThemes[0])
        ? (state.theme.flowerThemes[0].inner || state.theme.flowerThemes[0].core || '#fef08a')
        : '#fef08a';
      const rgb = hexToRgb(color);

      // Quantized micro coordinates for retro aesthetic
      const qx = Math.floor(this.x / state.charW) * state.charW;
      const qy = Math.floor(this.y / state.charH) * state.charH;

      // Delicate, soft radial underglow halo (subtle pinprick, non-blinding)
      const haloR = this.haloRadius * (1.0 + (state.enableAudioReact ? audioState.bass * 0.30 : 0.0));
      const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, haloR);
      grad.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${(alpha * 0.18).toFixed(3)})`);
      grad.addColorStop(0.45, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${(alpha * 0.05).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(this.x, this.y, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Sharp glowing glyph
      ctx.save();
      ctx.font = `bold ${state.fontSize * 1.15}px Consolas, monospace`;
      ctx.fillStyle = `rgba(${Math.min(255, rgb.r + 40)}, ${Math.min(255, rgb.g + 40)}, ${Math.min(255, rgb.b + 40)}, ${alpha.toFixed(3)})`;
      ctx.fillText(this.char, qx, qy);
      ctx.restore();
    }
  }

  class FireflySystem {
    constructor() {
      this.fireflies = [];
      this.syncCount();
    }

    syncCount() {
      const target = state.enableFireflies ? (state.fireflyCount || 22) : 0;
      while (this.fireflies.length < target) {
        this.fireflies.push(new Firefly());
      }
      while (this.fireflies.length > target) {
        this.fireflies.pop();
      }
    }

    updateAndRender(ctx, dt, cursor, flowerList) {
      if (!state.enableFireflies) return;
      this.syncCount();
      const mature = flowerList.filter(f => !f.isDead && !f.isDetached);
      for (const ff of this.fireflies) {
        ff.update(dt, cursor, mature);
        ff.render(ctx);
      }
    }
  }

  // --------------------------------------------------------------------------
  // STYLED BOTANICAL AUDIO EQUALIZER (48-BAND ASCII FREQUENCY SPECTRUM)
  // --------------------------------------------------------------------------
  class AudioSpectrumSystem {
    constructor() {
      this.numBars = 48;
      this.peaks = new Float32Array(this.numBars);
      this.peakHold = new Float32Array(this.numBars);
    }

    render(ctx, dt) {
      if (!state.enableSpectrum || !state.enableAudioReact) return;
      const maxHeight = state.spectrumHeight || 75;
      if (maxHeight <= 5) return;

      const w = state.width;
      const h = state.height;
      const barW = w / this.numBars;
      const baseY = h - 6;

      const theme = state.theme || PALETTES.sakura;
      const flTheme = (theme.flowerThemes && theme.flowerThemes[0]) ? theme.flowerThemes[0] : null;
      const stemColor = (theme.stems && theme.stems[4]) ? theme.stems[4] : '#10b981';
      const leafColor = (theme.leaves && theme.leaves[3]) ? theme.leaves[3] : '#34d399';
      const bloomColor = flTheme ? (flTheme.outer || flTheme.mid) : '#f43f5e';
      const peakColor = flTheme ? (flTheme.stamen || flTheme.inner) : '#facc15';

      ctx.save();
      ctx.font = `bold ${state.fontSize}px Consolas, monospace`;
      ctx.textAlign = 'center';

      for (let b = 0; b < this.numBars; b++) {
        const val = audioState.spectrum[b] || 0;
        const barH = Math.min(maxHeight, val * maxHeight);
        const bx = Math.floor((b + 0.5) * barW);

        // Update peak hold & smooth descent
        if (barH >= this.peaks[b]) {
          this.peaks[b] = barH;
          this.peakHold[b] = 0.28; // Hold peak for 280ms
        } else {
          if (this.peakHold[b] > 0) {
            this.peakHold[b] -= dt;
          } else {
            this.peaks[b] = Math.max(0, this.peaks[b] - 55.0 * dt);
          }
        }

        // Discrete vertical botanical stem & blossom stack
        const numChars = Math.floor(barH / state.charH);
        for (let i = 0; i <= numChars; i++) {
          const cy = baseY - i * state.charH;
          if (cy < baseY - maxHeight - 12) break;

          const frac = numChars > 0 ? (i / numChars) : 0;
          let char = '│';
          let col = stemColor;

          if (i === numChars) {
            // Crest bloom or spore
            if (frac > 0.70) {
              const blooms = ['*', '%', '#', '@', '+'];
              char = blooms[(b + i) % blooms.length];
              col = bloomColor;
            } else if (frac > 0.35) {
              char = (b % 2 === 0) ? '+' : '|';
              col = leafColor;
            } else {
              char = '.';
              col = stemColor;
            }
          } else if (i === numChars - 1 && frac > 0.45) {
            char = (b % 2 === 0) ? '+' : '|';
            col = leafColor;
          } else if (i % 3 === 1) {
            char = '|';
            col = stemColor;
          } else {
            char = '|';
            col = stemColor;
          }

          ctx.fillStyle = col;
          ctx.fillText(char, bx, cy);
        }

        // Peak celestial spore indicator
        if (this.peaks[b] > 6) {
          const py = baseY - this.peaks[b] - 4;
          const peakChar = (this.peaks[b] > maxHeight * 0.7) ? '^' : '.';
          ctx.fillStyle = peakColor;
          ctx.fillText(peakChar, bx, py);
        }
      }

      ctx.restore();
    }
  }

  // --------------------------------------------------------------------------
  // WORLD COLLECTIONS
  // --------------------------------------------------------------------------
  const vines = [];
  const flowers = [];
  const ripples = [];
  const ambientCreepers = [];
  let activeVine = null;
  const godRays = new GodRaysSystem();
  const fireflies = new FireflySystem();
  const spectrum = new AudioSpectrumSystem();

  function initAmbientCreepers() {
    ambientCreepers.length = 0;
    const w = state.width || window.innerWidth;
    const h = state.height || window.innerHeight;
    const spots = [
      { x: w * 0.15, y: -10, ang: Math.PI * 0.45 },
      { x: w * 0.85, y: h + 10, ang: -Math.PI * 0.55 },
      { x: -10, y: h * 0.65, ang: 0.15 },
      { x: w + 10, y: h * 0.35, ang: Math.PI - 0.15 },
      { x: w * 0.50, y: -10, ang: Math.PI * 0.5 }
    ];
    for (let i = 0; i < spots.length; i++) {
      const s = spots[i];
      ambientCreepers.push(new AmbientCreeperSource(i, s.x, s.y, s.ang));
    }
  }

  function spawnFlower(x, y, isExtraHuge = false, force = false) {
    // 1. Spacing check: Never stack flowers on top of each other!
    // Even when forced, maintain at least 65px clearance so blossoms never clip harshly
    const minSpacing = force ? 65 : (isExtraHuge ? 140 : 85);
    for (const f of flowers) {
      if (f.isDead || f.isDetached || f.state === 'detached') continue;
      const distSq = (f.cx - x) * (f.cx - x) + (f.cy - y) * (f.cy - y);
      if (distSq < minSpacing * minSpacing) return;
    }

    // 2. Strict active flower cap to keep composition clean, uncluttered & serene
    const maxAllowed = state.maxFlowers || 5;
    const activeAttached = flowers.filter(f => !f.isDead && !f.isDetached && f.state !== 'detached');
    if (activeAttached.length >= maxAllowed) {
      const oldestToWither = activeAttached.find(f => f.state === 'blooming' || f.state === 'lingering');
      if (oldestToWither) {
        oldestToWither.state = 'withering'; // Smoothly start reverse unbloom
      }
    }

    const fl = new ProceduralFlower(x, y, isExtraHuge);
    flowers.push(fl);
    ripples.push(new SoftRipple(x, y, isExtraHuge ? 180 : 90));
  }

  function clearAll() {
    vines.length = 0;
    flowers.length = 0;
    ripples.length = 0;
    activeVine = null;
    initAmbientCreepers();
  }

  // --------------------------------------------------------------------------
  // GEOMETRIC UTILITIES & INTERACTIVE REGION VINE GENERATOR
  // --------------------------------------------------------------------------
  function isPointInPoly(x, y, pts) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i].x, yi = pts[i].y;
      const xj = pts[j].x, yj = pts[j].y;
      const intersect = ((yi > y) !== (yj > y)) &&
        (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function getPolygonArea(pts) {
    let area = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      area += pts[i].x * pts[i + 1].y - pts[i + 1].x * pts[i].y;
    }
    return Math.abs(area) * 0.5;
  }

  function getScanlineSpans(scanY, pts) {
    const xs = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p1 = pts[i];
      const p2 = pts[i + 1];
      if ((p1.y <= scanY && p2.y > scanY) || (p2.y <= scanY && p1.y > scanY)) {
        const x = p1.x + ((scanY - p1.y) / (p2.y - p1.y)) * (p2.x - p1.x);
        xs.push(x);
      }
    }
    xs.sort((a, b) => a - b);
    const spans = [];
    for (let i = 0; i < xs.length - 1; i += 2) {
      spans.push([xs[i], xs[i + 1]]);
    }
    return spans;
  }

  const boxSelect = {
    active: false,
    startX: 0,
    startY: 0,
    currentX: 0,
    currentY: 0,
    isDragging: false
  };

  const cursorTrailHistory = []; // { x, y, time }

  function fillBoxRegionWithVines(x1, y1, x2, y2) {
    const minX = Math.max(0, Math.min(x1, x2));
    const maxX = Math.min(state.width, Math.max(x1, x2));
    const minY = Math.max(0, Math.min(y1, y2));
    const maxY = Math.min(state.height, Math.max(y1, y2));
    const w = maxX - minX;
    const h = maxY - minY;
    if (w < 20 || h < 20) return;

    // Spawning shockwave ripples
    ripples.push(new SoftRipple(minX + w * 0.5, minY + h * 0.5, Math.max(w, h) * 0.8));

    // 1. Perimeter border frame (crawling along edges with natural organic waviness)
    const borderVine = new HighResVine();
    borderVine.maxAge = (state.trailPersistence * 1.5) + (Math.random() - 0.5) * 2.5;
    const step = 12;

    // Top edge
    for (let x = minX; x < maxX; x += step) {
      const nextX = Math.min(maxX, x + step);
      const wave = Math.sin((x - minX) * 0.08) * 3;
      borderVine.addSegment(x, minY + wave, nextX, minY + Math.sin((nextX - minX) * 0.08) * 3);
    }
    // Right edge
    for (let y = minY; y < maxY; y += step) {
      const nextY = Math.min(maxY, y + step);
      const wave = Math.cos((y - minY) * 0.08) * 3;
      borderVine.addSegment(maxX + wave, y, maxX + Math.cos((nextY - minY) * 0.08) * 3, nextY);
    }
    // Bottom edge
    for (let x = maxX; x > minX; x -= step) {
      const nextX = Math.max(minX, x - step);
      const wave = Math.sin((x - minX) * 0.08) * 3;
      borderVine.addSegment(x, maxY + wave, nextX, maxY + Math.sin((nextX - minX) * 0.08) * 3);
    }
    // Left edge
    for (let y = maxY; y > minY; y -= step) {
      const nextY = Math.max(minY, y - step);
      const wave = Math.cos((y - minY) * 0.08) * 3;
      borderVine.addSegment(minX + wave, y, minX + Math.cos((nextY - minY) * 0.08) * 3, nextY);
    }
    vines.push(borderVine);

    // 2. Interior horizontal serpentine vines
    const numRows = Math.max(2, Math.min(7, Math.floor(h / 32)));
    for (let r = 1; r <= numRows; r++) {
      const targetY = minY + (h * r) / (numRows + 1);
      const rowVine = new HighResVine();
      rowVine.maxAge = (state.trailPersistence * 1.5) + (Math.random() - 0.5) * 2.5;
      const dir = (r % 2 === 0) ? 1 : -1;
      const startX = (dir === 1) ? minX + 6 : maxX - 6;
      const endX = (dir === 1) ? maxX - 6 : minX + 6;

      let cx = startX;
      let cy = targetY;
      const steps = Math.ceil(Math.abs(endX - startX) / 14);
      for (let s = 1; s <= steps; s++) {
        const nx = (dir === 1) ? Math.min(endX, startX + s * 14) : Math.max(endX, startX - s * 14);
        const ny = targetY + Math.sin(s * 0.38 + r) * 7;
        rowVine.addSegment(cx, cy, nx, ny);
        cx = nx;
        cy = ny;
      }
      vines.push(rowVine);
    }

    // 3. Interior diagonal cross tendrils
    const numCross = Math.max(1, Math.min(4, Math.floor(w / 70)));
    for (let c = 0; c < numCross; c++) {
      const diagVine = new HighResVine();
      diagVine.maxAge = (state.trailPersistence * 1.5) + (Math.random() - 0.5) * 2.5;
      const startX = minX + (w * (c + 0.5)) / numCross;
      let cx = startX;
      let cy = maxY - 6;
      const steps = Math.ceil(h / 12);
      for (let s = 1; s <= steps; s++) {
        const ny = Math.max(minY + 6, maxY - s * 12);
        const nx = cx + Math.sin(s * 0.32 + c * 2) * 8 + ((c % 2 === 0 ? 1 : -1) * 3);
        const clampedX = Math.max(minX + 6, Math.min(maxX - 6, nx));
        diagVine.addSegment(cx, cy, clampedX, ny);
        cx = clampedX;
        cy = ny;
      }
      vines.push(diagVine);
    }

    trimExcessVines(vines, 80);

    // 4. Subtle, refined centerpiece blossom (1 single focal bloom)
    spawnFlower(minX + w * 0.5, minY + h * 0.5, true, false);
  }

  function fillLoopRegionWithVines(loopPts, area, inter) {
    const minX = Math.max(0, Math.min(...loopPts.map(p => p.x)));
    const maxX = Math.min(state.width, Math.max(...loopPts.map(p => p.x)));
    const minY = Math.max(0, Math.min(...loopPts.map(p => p.y)));
    const maxY = Math.min(state.height, Math.max(...loopPts.map(p => p.y)));
    const w = maxX - minX;
    const h = maxY - minY;

    // Centroid
    let sumX = 0, sumY = 0;
    const n = loopPts.length - 1;
    for (let i = 0; i < n; i++) {
      sumX += loopPts[i].x;
      sumY += loopPts[i].y;
    }
    const cx = sumX / n;
    const cy = sumY / n;

    // Ripple shockwaves
    if (inter) ripples.push(new SoftRipple(inter.x, inter.y, Math.min(180, Math.max(w, h) * 0.6)));
    ripples.push(new SoftRipple(cx, cy, Math.max(w, h) * 0.8));

    // 1. Perimeter border vine
    const borderVine = new HighResVine();
    borderVine.maxAge = (state.trailPersistence * 1.5) + (Math.random() - 0.5) * 2.5;
    for (let i = 0; i < loopPts.length - 1; i++) {
      borderVine.addSegment(loopPts[i].x, loopPts[i].y, loopPts[i + 1].x, loopPts[i + 1].y);
    }
    vines.push(borderVine);

    // 2. Interior horizontal serpentine vines via scanlines
    const stepY = Math.max(18, Math.min(32, Math.floor(h / 5)));
    let rowIndex = 0;
    for (let y = minY + stepY * 0.7; y < maxY - stepY * 0.3; y += stepY) {
      rowIndex++;
      const spans = getScanlineSpans(y, loopPts);
      for (const [xStart, xEnd] of spans) {
        if (xEnd - xStart < 20) continue;
        const rowVine = new HighResVine();
        rowVine.maxAge = (state.trailPersistence * 1.5) + (Math.random() - 0.5) * 2.5;
        const dir = (rowIndex % 2 === 0) ? 1 : -1;
        const sx = (dir === 1) ? xStart + 4 : xEnd - 4;
        const ex = (dir === 1) ? xEnd - 4 : xStart + 4;
        const segSteps = Math.ceil(Math.abs(ex - sx) / 12);

        let px = sx;
        let py = y;
        for (let s = 1; s <= segSteps; s++) {
          const nx = sx + (ex - sx) * (s / segSteps);
          const ny = y + Math.sin(s * 0.45 + rowIndex) * 6;
          if (isPointInPoly(nx, ny, loopPts)) {
            rowVine.addSegment(px, py, nx, ny);
            px = nx;
            py = ny;
          }
        }
        if (rowVine.nodes.length > 0) vines.push(rowVine);
      }
    }

    // 3. Radial tendrils from centroid
    const numTendrils = Math.max(3, Math.min(6, Math.floor(Math.sqrt(area) / 25)));
    for (let k = 0; k < numTendrils; k++) {
      const angle = (k / numTendrils) * Math.PI * 2 + (k % 2 === 0 ? 0.2 : -0.2);
      const tendril = new HighResVine();
      tendril.maxAge = (state.trailPersistence * 1.5) + (Math.random() - 0.5) * 2.5;
      let px = cx;
      let py = cy;
      let dist = 10;
      while (dist < Math.max(w, h)) {
        const nx = cx + Math.cos(angle + dist * 0.015) * dist;
        const ny = cy + Math.sin(angle + dist * 0.015) * dist;
        if (!isPointInPoly(nx, ny, loopPts)) break;
        tendril.addSegment(px, py, nx, ny);
        px = nx;
        py = ny;
        dist += 12;
      }
      if (tendril.nodes.length > 0) vines.push(tendril);
    }

    trimExcessVines(vines, 80);

    // 4. Subtle, refined single flower at the heart of the closed loop
    if (isPointInPoly(cx, cy, loopPts)) {
      spawnFlower(cx, cy, false, false);
    } else if (inter) {
      spawnFlower(inter.x, inter.y, false, false);
    }
  }

  // --------------------------------------------------------------------------
  // OPTICAL CURVATURE & LENS COMPENSATION HELPER
  // Maps a screen-space coordinate (x, y) to the exact canvas texture coordinate
  // that, after WebGL lens distortion & auto-zoom, will land precisely at (x, y).
  // Pre-computes and caches frame-level invariants for high-fps efficiency.
  // --------------------------------------------------------------------------
  let cachedLensFrame = -1;
  let cachedLensParams = null;

  function getLensFrameParams() {
    if (cachedLensFrame === state.time && cachedLensParams) {
      return cachedLensParams;
    }
    cachedLensFrame = state.time;
    if ((!state.enableLens || state.curvature <= 0.0001) && !state.lensZoom) {
      cachedLensParams = null;
      return null;
    }

    const aspect = state.width / state.height;
    const cornerR2 = (0.5 * aspect) * (0.5 * aspect) + 0.25;
    const autoZoom = (state.enableLens && state.autoLensZoom !== false)
      ? (1.0 + state.curvature * cornerR2 * 1.015)
      : 1.0;

    const bassPower = state.enableAudioReact ? (audioState.bass * 0.70 + audioState.beat * 0.50) : 0.0;
    const totalZoom = autoZoom * (1.0 + (state.lensZoom || 0.0)) * (1.0 + bassPower * 0.018);
    const effectiveDistortion = state.enableLens ? (state.curvature * (1.0 + bassPower * 0.25)) : 0.0;

    cachedLensParams = { aspect, totalZoom, effectiveDistortion };
    return cachedLensParams;
  }

  function screenToCanvasCoords(screenX, screenY, compFactor) {
    const params = getLensFrameParams();
    if (!params) {
      return { x: screenX, y: screenY };
    }

    const factor = compFactor !== undefined
      ? compFactor
      : (state.widgetCurvatureCompensation !== undefined ? state.widgetCurvatureCompensation : 1.0);

    const { aspect, totalZoom, effectiveDistortion } = params;
    const uvX = screenX / state.width;
    const uvY = screenY / state.height;

    let dx = (uvX - 0.5) * aspect;
    let dy = (uvY - 0.5);

    if (totalZoom > 0.001) {
      dx /= totalZoom;
      dy /= totalZoom;
    }

    const r2 = dx * dx + dy * dy;
    let warpedUvX = uvX;
    let warpedUvY = uvY;

    if (effectiveDistortion > 0.001) {
      const distFactor = 1.0 + effectiveDistortion * r2;
      warpedUvX = 0.5 + (dx * distFactor) / aspect;
      warpedUvY = 0.5 + (dy * distFactor);
    } else if (totalZoom > 0.001) {
      warpedUvX = 0.5 + dx / aspect;
      warpedUvY = 0.5 + dy;
    }

    const targetX = warpedUvX * state.width;
    const targetY = warpedUvY * state.height;

    return {
      x: screenX + (targetX - screenX) * factor,
      y: screenY + (targetY - screenY) * factor
    };
  }

  function renderBoxSelectMarquee(ctx) {
    const bx1 = Math.min(boxSelect.startX, boxSelect.currentX);
    const by1 = Math.min(boxSelect.startY, boxSelect.currentY);
    const bx2 = Math.max(boxSelect.startX, boxSelect.currentX);
    const by2 = Math.max(boxSelect.startY, boxSelect.currentY);
    const bw = bx2 - bx1;
    const bh = by2 - by1;

    ctx.save();
    const accent = (state.theme && state.theme.flowerThemes && state.theme.flowerThemes[0])
      ? state.theme.flowerThemes[0].outer
      : '#ff758f';

    // 1. Translucent backdrop fill
    ctx.fillStyle = hexToRgba(accent, 0.08);
    ctx.fillRect(bx1, by1, bw, bh);

    // 2. Animated marching ants dashed border
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.lineDashOffset = -state.time * 24;
    ctx.strokeRect(bx1, by1, bw, bh);
    ctx.setLineDash([]);

    // 3. Ornate ASCII corner brackets
    ctx.font = 'bold 15px Consolas, monospace';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('┌', bx1 + 6, by1 + 6);
    ctx.fillText('┐', bx2 - 6, by1 + 6);
    ctx.fillText('└', bx1 + 6, by2 - 6);
    ctx.fillText('┘', bx2 - 6, by2 - 6);

    // 4. Dimension & region badge
    const badgeText = `:: REGION ${Math.round(bw)} × ${Math.round(bh)} ::`;
    ctx.font = 'bold 10px Consolas, monospace';
    const textW = ctx.measureText(badgeText).width;
    const badgeX = bx1 + 8;
    const badgeY = by2 + 4 <= state.height - 24 ? by2 + 4 : by1 - 22;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
    ctx.fillRect(badgeX, badgeY, textW + 12, 18);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    ctx.strokeRect(badgeX, badgeY, textW + 12, 18);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, badgeX + 6, badgeY + 9);

    ctx.restore();
  }

  // --------------------------------------------------------------------------
  // WIDGET OPTICAL CANVAS BACKGROUNDS (EXACT BOX-SELECTION AESTHETIC)
  // Rendered to offCtx BEFORE WebGL pass so they are affected by Lens & Chroma,
  // while DOM widget contents float crisply and undistorted on top.
  // Fully compensated towards center against optical lens screen curvature.
  // --------------------------------------------------------------------------
  function drawWidgetBoxBackground(ctx, bx1, by1, bw, bh, accent) {
    const bx2 = bx1 + bw;
    const by2 = by1 + bh;

    ctx.save();

    function traceBoxPath(inset) {
      const x1 = bx1 + (inset || 0);
      const y1 = by1 + (inset || 0);
      const x2 = bx2 - (inset || 0);
      const y2 = by2 - (inset || 0);

      const segments = 6;
      ctx.beginPath();

      // Top edge (left to right)
      for (let i = 0; i <= segments; i++) {
        const pt = screenToCanvasCoords(x1 + (x2 - x1) * (i / segments), y1);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }

      // Right edge (top to bottom)
      for (let i = 1; i <= segments; i++) {
        const pt = screenToCanvasCoords(x2, y1 + (y2 - y1) * (i / segments));
        ctx.lineTo(pt.x, pt.y);
      }

      // Bottom edge (right to left)
      for (let i = 1; i <= segments; i++) {
        const pt = screenToCanvasCoords(x2 - (x2 - x1) * (i / segments), y2);
        ctx.lineTo(pt.x, pt.y);
      }

      // Left edge (bottom to top)
      for (let i = 1; i < segments; i++) {
        const pt = screenToCanvasCoords(x1, y2 - (y2 - y1) * (i / segments));
        ctx.lineTo(pt.x, pt.y);
      }

      ctx.closePath();
    }

    // 1. Dark gothic translucent backdrop fill
    ctx.fillStyle = 'rgba(6, 8, 14, 0.82)';
    traceBoxPath(0);
    ctx.fill();

    // 2. Translucent theme accent tint wash
    ctx.fillStyle = hexToRgba(accent, 0.08);
    traceBoxPath(0);
    ctx.fill();

    // 3. Subtle ambient inner glow
    ctx.strokeStyle = hexToRgba(accent, 0.18);
    ctx.lineWidth = 2.5;
    traceBoxPath(1.5);
    ctx.stroke();

    // 4. Static dashed border (signature box-select dashed styling, zero animation)
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.lineDashOffset = 0;
    traceBoxPath(0);
    ctx.stroke();
    ctx.setLineDash([]);

    // 5. Ornate ASCII corner brackets (exact box-select Consolas bold brackets)
    const b_tl = screenToCanvasCoords(bx1 + 6, by1 + 6);
    const b_tr = screenToCanvasCoords(bx2 - 6, by1 + 6);
    const b_bl = screenToCanvasCoords(bx1 + 6, by2 - 6);
    const b_br = screenToCanvasCoords(bx2 - 6, by2 - 6);

    ctx.font = 'bold 15px Consolas, monospace';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('┌', b_tl.x, b_tl.y);
    ctx.fillText('┐', b_tr.x, b_tr.y);
    ctx.fillText('└', b_bl.x, b_bl.y);
    ctx.fillText('┘', b_br.x, b_br.y);

    ctx.restore();
  }

  function drawWidgetRoundBackground(ctx, cx, cy, radius, accent) {
    ctx.save();

    function traceCirclePath(r) {
      const steps = 48;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2;
        const px = cx + Math.cos(theta) * r;
        const py = cy + Math.sin(theta) * r;
        const pt = screenToCanvasCoords(px, py);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
    }

    // 1. Dark gothic translucent circular backdrop
    ctx.fillStyle = 'rgba(6, 8, 14, 0.84)';
    traceCirclePath(radius);
    ctx.fill();

    // 2. Translucent accent tint wash
    ctx.fillStyle = hexToRgba(accent, 0.08);
    traceCirclePath(radius);
    ctx.fill();

    // 3. Subtle ambient inner glow ring
    ctx.strokeStyle = hexToRgba(accent, 0.22);
    ctx.lineWidth = 2.0;
    traceCirclePath(radius - 2);
    ctx.stroke();

    // 4. Inner concentric radar ring
    ctx.strokeStyle = hexToRgba(accent, 0.12);
    ctx.lineWidth = 1.0;
    ctx.setLineDash([3, 5]);
    traceCirclePath(radius * 0.48);
    ctx.stroke();
    ctx.setLineDash([]);

    // 5. Dashed circular boundary ring (signature box-select dashed styling, zero animation)
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.lineDashOffset = 0;
    traceCirclePath(radius);
    ctx.stroke();
    ctx.setLineDash([]);

    // 6. Cardinal + ordinal compass tick marks (every 45 degrees)
    const angles = [
      { a: 0, len: 7, w: 1.5 },
      { a: Math.PI / 4, len: 4, w: 1.0 },
      { a: Math.PI / 2, len: 7, w: 1.5 },
      { a: (3 * Math.PI) / 4, len: 4, w: 1.0 },
      { a: Math.PI, len: 7, w: 1.5 },
      { a: (5 * Math.PI) / 4, len: 4, w: 1.0 },
      { a: (3 * Math.PI) / 2, len: 7, w: 1.5 },
      { a: (7 * Math.PI) / 4, len: 4, w: 1.0 }
    ];

    for (let i = 0; i < angles.length; i++) {
      const item = angles[i];
      ctx.strokeStyle = accent;
      ctx.lineWidth = item.w;
      const p1 = screenToCanvasCoords(cx + Math.cos(item.a) * (radius - item.len), cy + Math.sin(item.a) * (radius - item.len));
      const p2 = screenToCanvasCoords(cx + Math.cos(item.a) * (radius + item.len), cy + Math.sin(item.a) * (radius + item.len));
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }

    ctx.restore();
  }

  const cachedWidgetRects = new Map();
  let lastWidgetRectRefresh = 0;

  function invalidateWidgetRectCache() {
    cachedWidgetRects.clear();
    lastWidgetRectRefresh = 0;
  }

  function renderWidgetCanvasBackgrounds(ctx, shiftX = 0, shiftY = 0) {
    if (state.enableWidgetBackgrounds === false) return;

    const now = performance.now();
    const shouldRefreshRects = (now - lastWidgetRectRefresh > 300) || state.allowWidgetDragging;
    if (shouldRefreshRects) {
      lastWidgetRectRefresh = now;
    }

    const accent = (state.theme && state.theme.flowerThemes && state.theme.flowerThemes[0])
      ? state.theme.flowerThemes[0].outer
      : '#ff758f';

    const widgetConfigs = [
      { id: 'gothicClockWidget', padX: 14, padY: 10, enabled: state.enableGothicClock !== false },
      { id: 'gothicCalendarWidget', padX: 14, padY: 10, enabled: state.enableCalendar !== false },
      { id: 'wifiWidget', padX: 12, padY: 8, enabled: state.enableWifiWidget !== false },
      { id: 'bluetoothWidget', padX: 12, padY: 8, enabled: state.enableBluetoothWidget !== false },
      { id: 'batteryWidget', padX: 12, padY: 8, enabled: state.enableBatteryWidget !== false },
      { id: 'storageWidget', padX: 14, padY: 10, enabled: state.enableStorageWidget !== false },
      { id: 'perfWidget', padX: 14, padY: 10, enabled: state.enablePerfWidget !== false },
      { id: 'nowPlayingCard', padLeft: 8, padRight: 8, padTop: 6, padBottom: 2, enabled: state.enableHugeSpectrum !== false }
    ];

    for (let i = 0; i < widgetConfigs.length; i++) {
      const cfg = widgetConfigs[i];
      if (!cfg.enabled) continue;
      const el = document.getElementById(cfg.id);
      if (!el || el.classList.contains('hidden')) continue;
      if (el.closest && el.closest('.hidden')) continue;

      try {
        let rect;
        if (shouldRefreshRects || !cachedWidgetRects.has(cfg.id)) {
          const r = el.getBoundingClientRect();
          if (r && r.width > 0 && r.height > 0) {
            rect = { left: r.left - shiftX, top: r.top - shiftY, width: r.width, height: r.height };
            cachedWidgetRects.set(cfg.id, rect);
          } else {
            cachedWidgetRects.delete(cfg.id);
            continue;
          }
        } else {
          rect = cachedWidgetRects.get(cfg.id);
        }

        if (!rect || rect.width <= 0 || rect.height <= 0) continue;

        if (cfg.isRound) {
          const cx = rect.left + rect.width / 2 + shiftX;
          const cy = rect.top + rect.height / 2 + shiftY;
          const radius = Math.max(rect.width, rect.height) * 0.5 + 4;
          drawWidgetRoundBackground(ctx, cx, cy, radius, accent);
        } else {
          const padLeft = cfg.padLeft !== undefined ? cfg.padLeft : (cfg.padX || 0);
          const padRight = cfg.padRight !== undefined ? cfg.padRight : (cfg.padX || 0);
          const padTop = cfg.padTop !== undefined ? cfg.padTop : (cfg.padY || 0);
          const padBottom = cfg.padBottom !== undefined ? cfg.padBottom : (cfg.padY || 0);

          const bx1 = Math.round(rect.left - padLeft + shiftX);
          const by1 = Math.round(rect.top - padTop + shiftY);
          const bw = Math.round(rect.width + padLeft + padRight);
          const bh = Math.round(rect.height + padTop + padBottom);

          drawWidgetBoxBackground(ctx, bx1, by1, bw, bh, accent);
        }
      } catch (_) {}
    }
  }

  // --------------------------------------------------------------------------
  // CURSOR VINE WEAVING & INTERSECTION DETECTION
  // --------------------------------------------------------------------------
  let lastWeaveX = window.innerWidth / 2;
  let lastWeaveY = window.innerHeight / 2;
  let lastUserCrossingBloomTime = 0;

  function handlePointerMove(e) {
    const curX = e.clientX;
    const curY = e.clientY;

    mouse.normX = curX / state.width;
    mouse.normY = curY / state.height;

    // Update cursor parallax targets (-1.0 to 1.0 from center)
    const normCenterX = (curX - state.width * 0.5) / (state.width * 0.5);
    const normCenterY = (curY - state.height * 0.5) / (state.height * 0.5);
    parallax.targetX = Math.max(-1, Math.min(1, normCenterX));
    parallax.targetY = Math.max(-1, Math.min(1, normCenterY));

    mouse.vx = (curX - mouse.x);
    mouse.vy = (curY - mouse.y);
    mouse.speed = Math.hypot(mouse.vx, mouse.vy);

    mouse.x = curX;
    mouse.y = curY;
    mouse.lastMoveTime = Date.now();

    // Box select drag tracking
    if (boxSelect.active) {
      boxSelect.currentX = curX;
      boxSelect.currentY = curY;
      const dragDist = Math.hypot(curX - boxSelect.startX, curY - boxSelect.startY);
      if (dragDist >= 14) {
        boxSelect.isDragging = true;
      }
    }

    // Reset stationary cursor timer if moved more than 14px from resting anchor
    const distFromStill = Math.hypot(curX - mouse.stillAnchorX, curY - mouse.stillAnchorY);
    if (distFromStill > 14) {
      mouse.stillAnchorX = curX;
      mouse.stillAnchorY = curY;
      mouse.stillStartTime = Date.now();
      mouse.hasBloomedAtStill = false;
    }

    // High resolution: record segment every 10px!
    const dist = Math.hypot(curX - lastWeaveX, curY - lastWeaveY);
    if (dist >= 10 && !boxSelect.isDragging) {
      if (!activeVine || activeVine.nodes.length > 80) {
        activeVine = new HighResVine();
        vines.push(activeVine);
        trimExcessVines(vines, 80);
      }

      const x1 = lastWeaveX;
      const y1 = lastWeaveY;
      const x2 = curX;
      const y2 = curY;
      const now = Date.now();

      // ----------------------------------------------------------------------
      // CLOSED LOOP PATH DETECTION & VINE REGION FILLING
      // When cursor weaves around and closes a loop with its path, fill it!
      // ----------------------------------------------------------------------
      while (cursorTrailHistory.length > 0 && (now - cursorTrailHistory[0].time > 6000)) {
        cursorTrailHistory.shift();
      }

      if (state.enableRegionFill !== false && cursorTrailHistory.length >= 8) {
        for (let i = 0; i < cursorTrailHistory.length - 6; i++) {
          const pA = cursorTrailHistory[i];
          const pB = cursorTrailHistory[i + 1];
          const inter = checkLineIntersection(x1, y1, x2, y2, pA.x, pA.y, pB.x, pB.y);
          if (inter) {
            const loop = [{ x: inter.x, y: inter.y }];
            for (let j = i + 1; j < cursorTrailHistory.length; j++) {
              loop.push({ x: cursorTrailHistory[j].x, y: cursorTrailHistory[j].y });
            }
            loop.push({ x: x1, y: y1 });
            loop.push({ x: inter.x, y: inter.y });

            const loopArea = getPolygonArea(loop);
            if (loopArea >= 750) {
              fillLoopRegionWithVines(loop, loopArea, inter);
              cursorTrailHistory.splice(i, cursorTrailHistory.length - i);
              break;
            }
          }
        }
      }

      cursorTrailHistory.push({ x: curX, y: curY, time: now });
      if (cursorTrailHistory.length > 200) cursorTrailHistory.shift();

      // Intersection detection: Crossing other vines rarely sprouts a procedural blossom
      if (now - lastUserCrossingBloomTime > 1200) {
        let spawnedCrossing = false;
        for (const v of vines) {
          if (spawnedCrossing) break;
          const isCurrent = (v === activeVine);
          const limit = isCurrent ? Math.max(0, v.segments.length - 4) : v.segments.length;

          for (let i = 0; i < limit; i++) {
            const seg = v.segments[i];
            const inter = checkLineIntersection(x1, y1, x2, y2, seg.x1, seg.y1, seg.x2, seg.y2);
            if (inter) {
              if (Math.random() < 0.35) {
                spawnFlower(inter.x, inter.y, false);
                lastUserCrossingBloomTime = now;
                spawnedCrossing = true;
                break;
              }
            }
          }
        }
      }

      activeVine.addSegment(x1, y1, x2, y2);
      lastWeaveX = curX;
      lastWeaveY = curY;
    }
  }

  // --------------------------------------------------------------------------
  // LIVELY WALLPAPER DESKTOP CURSOR LISTENER (DESKTOP PARALLAX & VINE WEAVING)
  // --------------------------------------------------------------------------
  window.livelyCurrentPosition = function(max_x, max_y, current_x, current_y) {
    if (typeof max_x === 'number' && max_x > 0 && typeof max_y === 'number' && max_y > 0) {
      const curX = (current_x / max_x) * state.width;
      const curY = (current_y / max_y) * state.height;
      handlePointerMove({ clientX: curX, clientY: curY });
    }
  };

  function handlePointerDown(e) {
    if (e.target.closest('#hud') || e.target.closest('#floatingPill') ||
        e.target.closest('#gothicClockWidget') || e.target.closest('#gothicCalendarWidget') ||
        e.target.closest('#hugeSpectrumWidget')) return;

    if (e.button !== 0) return;

    mouse.isDown = true;
    mouse.stillStartTime = Date.now();
    mouse.hasBloomedAtStill = true;

    boxSelect.active = true;
    boxSelect.startX = e.clientX;
    boxSelect.startY = e.clientY;
    boxSelect.currentX = e.clientX;
    boxSelect.currentY = e.clientY;
    boxSelect.isDragging = false;
  }

  function handlePointerUp() {
    mouse.isDown = false;

    if (boxSelect.active) {
      if (boxSelect.isDragging && state.enableRegionFill !== false) {
        const x1 = Math.min(boxSelect.startX, boxSelect.currentX);
        const y1 = Math.min(boxSelect.startY, boxSelect.currentY);
        const x2 = Math.max(boxSelect.startX, boxSelect.currentX);
        const y2 = Math.max(boxSelect.startY, boxSelect.currentY);
        const w = x2 - x1;
        const h = y2 - y1;

        if (w >= 20 && h >= 20) {
          fillBoxRegionWithVines(x1, y1, x2, y2);
        }
      } else {
        // Direct click without dragging: SPAWNS EXTRA HUGE EMPEROR FLOWER!
        const cx = boxSelect.startX;
        const cy = boxSelect.startY;
        spawnFlower(cx, cy, true);

        // Radiate 4 curving leafy vine branches outward from click
        for (let i = 0; i < 4; i++) {
          const angle = (i / 4) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
          const vine = new HighResVine();
          vine.maxAge = state.trailPersistence + (Math.random() - 0.5) * 1.8;
          let sx = cx;
          let sy = cy;
          for (let s = 1; s <= 8; s++) {
            const nx = sx + Math.cos(angle + s * 0.08) * (state.charW * 2.2);
            const ny = sy + Math.sin(angle + s * 0.08) * (state.charH * 1.8);
            vine.addSegment(sx, sy, nx, ny);
            sx = nx;
            sy = ny;
          }
          vines.push(vine);
        }
        trimExcessVines(vines, 80);
      }

      boxSelect.active = false;
      boxSelect.isDragging = false;
    }
  }

  // --------------------------------------------------------------------------
  // MAIN ANIMATION LOOP (MAXIMUM AVAILABLE REFRESH RATE / UNTHROTTLED)
  // --------------------------------------------------------------------------
  let lastTimestamp = 0;

  function animate(timestamp) {
    requestAnimationFrame(animate);

    if (!lastTimestamp) {
      lastTimestamp = timestamp;
      return;
    }

    const elapsed = (timestamp - lastTimestamp) / 1000;
    lastTimestamp = timestamp;

    // Run at maximum available framerate (no artificial throttling)
    // Clamp dt to 0.1s to avoid physics instability on window pause or minimize
    const dt = Math.min(elapsed, 0.1);
    state.time += dt;

    // Update real-time system audio visualizer & beat tracking
    updateAudioState(dt);

    if (Date.now() - mouse.lastMoveTime > 300) {
      mouse.vx = 0;
      mouse.vy = 0;
      mouse.speed = 0;
    } else {
      const mouseDecay = Math.exp(-2.0 * dt);
      mouse.vx *= mouseDecay;
      mouse.vy *= mouseDecay;
      mouse.speed = Math.hypot(mouse.vx, mouse.vy);
    }

    // Update Smooth Parallax Lerp (4 Logical Layers)
    parallax.currentX += (parallax.targetX - parallax.currentX) * 0.08;
    parallax.currentY += (parallax.targetY - parallax.currentY) * 0.08;

    const px = parallax.currentX;
    const py = parallax.currentY;

    // Logical Layer Parallax Displacements:
    // Layer 0: Celestial sunbeams / god rays (handled inside godRays.render using px, py)
    // Layer 1: Midground Living Garden (vines, blossoms, petals, fireflies)
    const gardenShiftX = px * -10;
    const gardenShiftY = py * -6;
    // Layer 2: Foreground Desktop Widgets Layer (#widgetsLayer & cyber canvas borders)
    const widgetShiftX = px * 14;
    const widgetShiftY = py * 9;
    // Layer 3: Surface Glass Scratch Overlays (#screenDamageOverlay, #screenDamageOverlay2)
    const surfaceShiftX = px * -18;
    const surfaceShiftY = py * -12;
    const surfaceShift2X = px * -23;
    const surfaceShift2Y = py * -15;

    // Layer 4: Fine Noise Grain Overlay (#noiseOverlay)
    const noiseShiftX = px * -19;
    const noiseShiftY = py * -13;

    // Apply Parallax Transforms to DOM Layers
    const widgetsLayer = document.getElementById('widgetsLayer');
    if (widgetsLayer) {
      widgetsLayer.style.transform = `translate3d(${widgetShiftX.toFixed(2)}px, ${widgetShiftY.toFixed(2)}px, 0)`;
    }

    const dmgOverlay = document.getElementById('screenDamageOverlay');
    if (dmgOverlay) {
      dmgOverlay.style.transform = `translate3d(${surfaceShiftX.toFixed(2)}px, ${surfaceShiftY.toFixed(2)}px, 0) scale(1.05)`;
    }

    const dmgOverlay2 = document.getElementById('screenDamageOverlay2');
    if (dmgOverlay2) {
      dmgOverlay2.style.transform = `translate3d(${surfaceShift2X.toFixed(2)}px, ${surfaceShift2Y.toFixed(2)}px, 0) scale(1.05)`;
    }

    const noiseOverlay = document.getElementById('noiseOverlay');
    if (noiseOverlay) {
      noiseOverlay.style.transform = `translate3d(${noiseShiftX.toFixed(2)}px, ${noiseShiftY.toFixed(2)}px, 0) scale(1.03)`;
    }

    // Stationary Cursor Bloom: If cursor rests still in one place for >= 2.8s, bloom a flower!
    const stillDuration = (Date.now() - mouse.stillStartTime) / 1000;
    const isOverUI = (hud && hud.matches && hud.matches(':hover')) ||
                     (floatingPill && floatingPill.matches && floatingPill.matches(':hover'));

    if (!isOverUI && !mouse.hasBloomedAtStill && stillDuration >= 2.8 && mouse.speed < 0.5 && !mouse.isDown) {
      if (mouse.stillAnchorX >= 15 && mouse.stillAnchorX <= state.width - 15 &&
          mouse.stillAnchorY >= 15 && mouse.stillAnchorY <= state.height - 15) {
        mouse.hasBloomedAtStill = true;
        spawnFlower(mouse.stillAnchorX - gardenShiftX, mouse.stillAnchorY - gardenShiftY, false, false);
      }
    }

    // 1. Offscreen 2D Render (Fine 8.5px Micro-Glyphs, Zero Blur)
    offCtx.fillStyle = state.theme.bg;
    offCtx.fillRect(0, 0, state.width, state.height);

    // Layer 0: Volumetric Celestial God Rays Pass
    godRays.render(offCtx, dt, px, py);

    // Layer 1: Interactive Botanical Garden (Midground Parallax)
    offCtx.save();
    offCtx.translate(gardenShiftX, gardenShiftY);

    // Luminous Flower Underglow Pass (Rendered smoothly beneath flowers & vines)
    if (state.enableFlowerGlow) {
      for (const f of flowers) {
        f.renderGlow(offCtx);
      }
    }

    // Update Autonomous Ambient Creeper Vines (Slow, Dimmer, Interactive)
    for (const creeper of ambientCreepers) {
      creeper.update(dt, state.width, state.height, vines);
    }

    // Render Ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.update(dt);
      r.render(offCtx);
      if (r.isDead) ripples.splice(i, 1);
    }

    // Render Vines with Blooming Leaves
    for (let i = vines.length - 1; i >= 0; i--) {
      const v = vines[i];
      v.update(dt);
      v.render(offCtx);
      if (v.isDead) vines.splice(i, 1);
    }

    // Render Procedural Flowers (Crossing & Extra Huge Click Blooms)
    for (let i = flowers.length - 1; i >= 0; i--) {
      const f = flowers[i];
      f.update(dt, flowers, ripples);
      f.render(offCtx);
      if (f.isDead) flowers.splice(i, 1);
    }

    // Bioluminescent Fireflies Pass (Meandering, interacting with flowers and cursor)
    fireflies.updateAndRender(offCtx, dt, mouse, flowers);

    // Styled Botanical Audio Spectrum Pass (48-band frequency equalizer along screen bottom)
    if (state.enableSpectrum && !state.enableHugeSpectrum) {
      spectrum.render(offCtx, dt);
    }

    // Box Select Drag Marquee Pass
    if (boxSelect.isDragging) {
      renderBoxSelectMarquee(offCtx);
    }

    // Audio Bass Drop Shockwave: Subwoofer kicks pulse expanding acoustic ripples
    if (state.enableAudioReact && audioState.beat > 0.88 && audioState.rawBass > 0.45 && ripples.length < 5) {
      ripples.push(new SoftRipple(state.width * 0.5, state.height * 0.55, 340));
    }

    offCtx.restore(); // Restore garden midground transform

    // Layer 2: Widget Canvas Cyber-Frames Pass (Moves in exact lockstep with #widgetsLayer)
    renderWidgetCanvasBackgrounds(offCtx, widgetShiftX, widgetShiftY);

    // Layer 2: Symmetrical High-Res Audio Spectrum Pass & Particle Bursts (Moves with #widgetsLayer)
    offCtx.save();
    offCtx.translate(widgetShiftX, widgetShiftY);
    renderHugeSpectrumToCanvas(offCtx, dt);
    offCtx.restore();

    // 2. WebGL Optical Lens Pass (Gentle 5% glass depth, NO cursor warp, Rich Chroma)
    renderWebGLPass();

    // 3. Slender Gothic Clock, Calendar, Media Card & Status Updates
    updateGothicClock(dt);
    updateHugeSpectrumMediaAndFooter(dt);
    updateGothicCalendar();
    updateSystemStatusWidgets();

    // Auto-hide HUD after 6s of inactivity
    if (state.hudVisible && Date.now() - mouse.lastMoveTime > 6000 && !mouse.isDown) {
      if (!hud.matches(':hover')) {
        toggleHud(false);
      }
    }
  }

  // --------------------------------------------------------------------------
  // UI BINDINGS
  // --------------------------------------------------------------------------
  function applyTheme(key, save = true) {
    if (!PALETTES[key]) return;
    state.themeKey = key;
    state.theme = PALETTES[key];

    const primAccent = (state.theme.flowerThemes && state.theme.flowerThemes[0])
      ? state.theme.flowerThemes[0].outer
      : '#ff758f';
    const secAccent = state.theme.accentSecondary || '#00f5d4';

    document.documentElement.style.setProperty('--bg-color', state.theme.bg);
    document.documentElement.style.setProperty('--accent', primAccent);
    document.documentElement.style.setProperty('--accent-glow', hexToRgba(primAccent, 0.45));
    document.documentElement.style.setProperty('--accent-secondary', secAccent);
    document.documentElement.style.setProperty('--accent-secondary-glow', hexToRgba(secAccent, 0.45));

    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === key);
    });

    for (const fl of flowers) {
      if (!fl.isDead && !fl.isDetached && fl.state !== 'detached') {
        fl.assignColors(state.theme);
      }
    }

    if (save) saveSettings();
  }

  function setGlyphStyle(style, save = true) {
    state.glyphStyle = 'classic';
    if (save) saveSettings();
  }

  function toggleHud(visible, save = false) {
    if (visible === undefined) state.hudVisible = !state.hudVisible;
    else state.hudVisible = visible;

    hud.classList.toggle('hidden', !state.hudVisible);
    floatingPill.classList.toggle('visible', !state.hudVisible);
    if (save) saveSettings();
  }

  function handleResize() {
    state.width = window.innerWidth;
    state.height = window.innerHeight;

    mainCanvas.width = state.width;
    mainCanvas.height = state.height;

    offCanvas.width = state.width;
    offCanvas.height = state.height;

    updateFontMetrics();
    invalidateWidgetRectCache();
    if (typeof recalculateSpectrumDimensions === 'function') {
      recalculateSpectrumDimensions();
    }
    if (frostedNoiseCanvas && offCtx) {
      try {
        frostedNoisePattern = offCtx.createPattern(frostedNoiseCanvas, 'repeat');
      } catch (_) {}
    }
    if (ambientCreepers.length === 0) {
      initAmbientCreepers();
    }
  }

  // --------------------------------------------------------------------------
  // SLENDER GOTHIC CLOCK (TOP RIGHT) & HUGE BOTTOM SPECTRUM
  // --------------------------------------------------------------------------
  function applyWidgetDragState() {
    document.body.classList.toggle('widgets-draggable', !!state.allowWidgetDragging);
    const dragToggle = document.getElementById('allowWidgetDraggingToggle');
    if (dragToggle) dragToggle.checked = !!state.allowWidgetDragging;

    const widgets = [
      { id: 'gothicClockWidget', name: 'Slender Gothic Clock' },
      { id: 'gothicCalendarWidget', name: 'ASCII Gothic Calendar' },
      { id: 'hugeSpectrumWidget', name: 'Symmetrical Spectrum & Media' },
      { id: 'wifiWidget', name: 'WiFi Status' },
      { id: 'bluetoothWidget', name: 'Bluetooth Status' },
      { id: 'batteryWidget', name: 'Battery Status' }
    ];
    widgets.forEach(w => {
      const el = document.getElementById(w.id);
      if (el) {
        el.title = state.allowWidgetDragging
          ? `${w.name} • Drag to reposition • Double-click to reset`
          : `${w.name} • Double-click to reset (Dragging locked in settings)`;
      }
    });
  }

  function applyWidgetVisibility() {
    applyWidgetDragState();
    invalidateWidgetRectCache();

    // 0. Calendar Widget (Top Left)
    const calWidget = document.getElementById('gothicCalendarWidget');
    if (calWidget) {
      calWidget.classList.toggle('hidden', !state.enableCalendar);
      if (state.calendarLeft !== null && state.calendarTop !== null) {
        calWidget.style.left = `${state.calendarLeft}px`;
        calWidget.style.top = `${state.calendarTop}px`;
      } else {
        calWidget.style.left = '';
        calWidget.style.top = '';
      }
    }

    // 1. Clock Widget (Top Right)
    const clockWidget = document.getElementById('gothicClockWidget');
    if (clockWidget) {
      clockWidget.classList.toggle('hidden', !state.enableGothicClock);
      if (state.clockLeft !== null && state.clockTop !== null) {
        clockWidget.style.left = `${state.clockLeft}px`;
        clockWidget.style.top = `${state.clockTop}px`;
        clockWidget.style.right = 'auto';
      } else {
        clockWidget.style.left = '';
        clockWidget.style.top = '';
        clockWidget.style.right = '';
      }
    }

    // 2. Huge Symmetrical Spectrum Widget (Bottom)
    const specWidget = document.getElementById('hugeSpectrumWidget');
    if (specWidget) {
      specWidget.classList.toggle('hidden', !state.enableHugeSpectrum);
      if (state.spectrumLeft !== null && state.spectrumTop !== null) {
        specWidget.style.left = `${state.spectrumLeft}px`;
        specWidget.style.top = `${state.spectrumTop}px`;
        specWidget.style.bottom = 'auto';
        specWidget.style.width = 'auto';
        specWidget.style.transform = 'none';
      } else {
        specWidget.style.left = '0';
        specWidget.style.top = 'auto';
        specWidget.style.bottom = '8px';
        specWidget.style.width = '100vw';
        specWidget.style.transform = 'none';
      }
    }

    // 3. WiFi Status Widget
    const wifiWidget = document.getElementById('wifiWidget');
    if (wifiWidget) {
      wifiWidget.classList.toggle('hidden', !state.enableWifiWidget);
      if (state.wifiLeft !== null && state.wifiTop !== null) {
        wifiWidget.style.left = `${state.wifiLeft}px`;
        wifiWidget.style.top = `${state.wifiTop}px`;
        wifiWidget.style.right = 'auto';
      } else {
        wifiWidget.style.left = '';
        wifiWidget.style.top = '';
        wifiWidget.style.right = '';
      }
    }

    // 4. Bluetooth Status Widget
    const btWidget = document.getElementById('bluetoothWidget');
    if (btWidget) {
      btWidget.classList.toggle('hidden', !state.enableBluetoothWidget);
      if (state.btLeft !== null && state.btTop !== null) {
        btWidget.style.left = `${state.btLeft}px`;
        btWidget.style.top = `${state.btTop}px`;
        btWidget.style.right = 'auto';
      } else {
        btWidget.style.left = '';
        btWidget.style.top = '';
        btWidget.style.right = '';
      }
    }

    // 5. Battery Status Widget
    const batteryWidget = document.getElementById('batteryWidget');
    if (batteryWidget) {
      batteryWidget.classList.toggle('hidden', !state.enableBatteryWidget);
      if (state.batteryLeft !== null && state.batteryTop !== null) {
        batteryWidget.style.left = `${state.batteryLeft}px`;
        batteryWidget.style.top = `${state.batteryTop}px`;
        batteryWidget.style.right = 'auto';
      } else {
        batteryWidget.style.left = '';
        batteryWidget.style.top = '';
        batteryWidget.style.right = '';
      }
    }

    // 6. Round ASCII Storage Status Widget
    const storageWidget = document.getElementById('storageWidget');
    if (storageWidget) {
      storageWidget.classList.toggle('hidden', !state.enableStorageWidget);
      if (state.storageLeft !== null && state.storageTop !== null) {
        storageWidget.style.left = `${state.storageLeft}px`;
        storageWidget.style.top = `${state.storageTop}px`;
        storageWidget.style.right = 'auto';
      } else {
        storageWidget.style.left = '';
        storageWidget.style.top = '';
        storageWidget.style.right = '';
      }
    }

    // 7. Gothic ASCII Performance Matrix Widget
    const perfWidget = document.getElementById('perfWidget');
    if (perfWidget) {
      perfWidget.classList.toggle('hidden', !state.enablePerfWidget);
      if (state.perfLeft !== null && state.perfTop !== null) {
        perfWidget.style.left = `${state.perfLeft}px`;
        perfWidget.style.top = `${state.perfTop}px`;
        perfWidget.style.right = 'auto';
      } else {
        perfWidget.style.left = '';
        perfWidget.style.top = '';
        perfWidget.style.right = '';
      }
    }
  }

  // Diverse High-Definition ASCII Clock Font Presets
  const CLOCK_FONT_PRESETS = {
    banner: {
      name: 'Colossal Banner (10-Line)',
      lines: 10,
      fontSize: '8px',
      lineHeight: '1.05',
      letterSpacing: '0px',
      digits: {
        '0': [
          '   ,a888a,   ',
          ' ,8P"\' `"Y8, ',
          ',8P       Y8,',
          '88         88',
          '88         88',
          '88         88',
          '88         88',
          '`8b       d8\'',
          ' `8ba, ,ad8\' ',
          '   "Y888P"   '
        ],
        '1': [
          '       88 ',
          '     ,d88 ',
          '   888888 ',
          '       88 ',
          '       88 ',
          '       88 ',
          '       88 ',
          '       88 ',
          '       88 ',
          '       88 '
        ],
        '2': [
          ' ad888888b, ',
          'd8"     "88 ',
          '         88 ',
          '        d8P ',
          '       a8P  ',
          '     ,d8P   ',
          '   ,d8P\'    ',
          ' ,d8P\'      ',
          'a88"        ',
          '88888888888 '
        ],
        '3': [
          ' ad888888b, ',
          'd8"     "88 ',
          '        a88 ',
          '       ,88P ',
          '     aad8"  ',
          '     ""Y8,  ',
          '       `88b ',
          '        "88 ',
          'Y8,     a88 ',
          ' "Y888888P\' '
        ],
        '4': [
          '        a8  ',
          '      ,d88  ',
          '    a8P88   ',
          '  ,d8" 88   ',
          ' a8P\'  88   ',
          ',d8"    88  ',
          '888888888888',
          '        88  ',
          '        88  ',
          '        88  '
        ],
        '5': [
          ' 88888888888',
          ' 88         ',
          ' 88         ',
          ' 88  ____   ',
          ' 88a8PPPP8b,',
          ' PP"     `8b',
          '          88',
          '          88',
          ' Y8a     a8P',
          '  "Y88888P" '
        ],
        '6': [
          '  ad8888ba, ',
          ' 8P\'    "Y8 ',
          'd8          ',
          '88          ',
          '88,dd888bb, ',
          '88P\'    `8b ',
          '88       88 ',
          '88       88 ',
          '88a     a8P ',
          ' "Y88888P"  '
        ],
        '7': [
          '888888888888',
          '       ,88\' ',
          '     ,88"   ',
          '    ,88\'    ',
          ' aaa888aa   ',
          '  ,8P       ',
          ' ,88        ',
          ' 88\'        ',
          ' 88         ',
          ' 88         '
        ],
        '8': [
          ' ad88888ba  ',
          'd8"     "8b ',
          '88       88 ',
          'Y8a     a8P ',
          ' "Y8aaa8P"  ',
          ' ,d8"""8b,  ',
          'd8"     "8b ',
          '88       88 ',
          'Y8a     a8P ',
          ' "Y88888P"  '
        ],
        '9': [
          ' ad88888ba  ',
          'd8"     "88 ',
          '88       88 ',
          '88       88 ',
          'Y8,    ,d88 ',
          ' "PPPPPP"88 ',
          '         88 ',
          '         8P ',
          '8b,    a8P  ',
          ' `"Y8888P\'  '
        ],
        ':': [
          '      ',
          '      ',
          '  ,a, ',
          '  "8" ',
          '      ',
          '      ',
          '  ,a, ',
          '  "8" ',
          '      ',
          '      '
        ]
      }
    },

    gothic: {
      name: 'Gothic Lancet Cathedral (5-Line)',
      lines: 5,
      fontSize: '14px',
      lineHeight: '1.18',
      letterSpacing: '0.8px',
      digits: {
        '0': [' ╭▲▲╮ ', ' │█░│ ', ' ││ │ ', ' │░█│ ', ' ╰┴┴╯ '],
        '1': ['  ╭▲  ', ' ╵││  ', '  ││  ', '  ││  ', ' ─┴┴─ '],
        '2': [' ╭▲▲╮ ', ' ╰─╮│ ', ' ╭▲╯│ ', ' │╭─╯ ', ' ╰┴── '],
        '3': [' ╭▲▲╮ ', ' ╰─╮│ ', '  ─┼┤ ', ' ╭─╯│ ', ' ╰┴┴╯ '],
        '4': [' │▲ │ ', ' ││ │ ', ' ╰┴─┼ ', '   ││ ', '   ─┴ '],
        '5': [' ╭▲── ', ' │╰─╮ ', ' ╰▲╮│ ', ' ╭─╯│ ', ' ╰┴┴╯ '],
        '6': [' ╭▲▲╮ ', ' │╭── ', ' │█▲╮ ', ' │░█│ ', ' ╰┴┴╯ '],
        '7': [' ╭▲▲╮ ', ' ╰─╮│ ', '   ││ ', '  ╭╯  ', '  ┴   '],
        '8': [' ╭▲▲╮ ', ' │█░│ ', ' ╭┼┼╮ ', ' │░█│ ', ' ╰┴┴╯ '],
        '9': [' ╭▲▲╮ ', ' │█░│ ', ' ╰▲█│ ', ' ──╮│ ', ' ╰┴┴╯ '],
        ':': ['  ·   ', '  †   ', '      ', '  †   ', '  ·   ']
      }
    },

    cyber: {
      name: 'Cyber Stencil Hex (5-Line)',
      lines: 5,
      fontSize: '14px',
      lineHeight: '1.18',
      letterSpacing: '0.8px',
      digits: {
        '0': ['◢████◣', '██  ██', '██  ██', '██  ██', '◥████◤'],
        '1': ['  ◢██ ', '  ███ ', '   ██ ', '   ██ ', ' ◢████'],
        '2': ['◢████◣', '▀▀  ██', '◢████◤', '██    ', '██████'],
        '3': ['◢████◣', '▀▀  ██', '  ███◤', '▄▄  ██', '◥████◤'],
        '4': ['██  ██', '██  ██', '██████', '    ██', '    ▀▀'],
        '5': ['██████', '██▄▄▄ ', '▀▀▀██◣', '▄▄  ██', '◥████◤'],
        '6': ['◢████◣', '██    ', '█████◣', '██  ██', '◥████◤'],
        '7': ['██████', '▀▀  ██', '   ◢█◤', '  ◢█◤ ', '  ▀▀  '],
        '8': ['◢████◣', '██  ██', '◢████◣', '██  ██', '◥████◤'],
        '9': ['◢████◣', '██  ██', '◥█████', '    ██', '◥████◤'],
        ':': ['      ', '  ◢◣  ', '      ', '  ◥◤  ', '      ']
      }
    },

    digital: {
      name: 'Retro Phosphor 7-Seg (5-Line)',
      lines: 5,
      fontSize: '14px',
      lineHeight: '1.18',
      letterSpacing: '0.8px',
      digits: {
        '0': ['▰▰▰▰▰▰', '▌    ▐', '▌    ▐', '▌    ▐', '▰▰▰▰▰▰'],
        '1': ['     ▐', '     ▐', '     ▐', '     ▐', '     ▐'],
        '2': ['▰▰▰▰▰▰', '     ▐', '▰▰▰▰▰▰', '▌     ', '▰▰▰▰▰▰'],
        '3': ['▰▰▰▰▰▰', '     ▐', '▰▰▰▰▰▰', '     ▐', '▰▰▰▰▰▰'],
        '4': ['▌    ▐', '▌    ▐', '▰▰▰▰▰▰', '     ▐', '     ▐'],
        '5': ['▰▰▰▰▰▰', '▌     ', '▰▰▰▰▰▰', '     ▐', '▰▰▰▰▰▰'],
        '6': ['▰▰▰▰▰▰', '▌     ', '▰▰▰▰▰▰', '▌    ▐', '▰▰▰▰▰▰'],
        '7': ['▰▰▰▰▰▰', '     ▐', '     ▐', '     ▐', '     ▐'],
        '8': ['▰▰▰▰▰▰', '▌    ▐', '▰▰▰▰▰▰', '▌    ▐', '▰▰▰▰▰▰'],
        '9': ['▰▰▰▰▰▰', '▌    ▐', '▰▰▰▰▰▰', '     ▐', '▰▰▰▰▰▰'],
        ':': ['      ', '  ■   ', '      ', '  ■   ', '      ']
      }
    },

    runic: {
      name: 'Nordic Elder Stave (5-Line)',
      lines: 5,
      fontSize: '14px',
      lineHeight: '1.18',
      letterSpacing: '0.8px',
      digits: {
        '0': [' ᚴ──ᚴ ', ' │᛭ │ ', ' │  │ ', ' │᛭ │ ', ' ᛘ──ᛘ '],
        '1': ['   ᛐ  ', '  ╱│  ', '   │  ', '   │  ', '  ─┴─ '],
        '2': [' ᚴ──╮ ', '    │ ', ' ╭──ᛉ ', ' │    ', ' ᛘ─── '],
        '3': [' ᚴ──╮ ', '    │ ', ' ───ᛉ ', '    │ ', ' ᛘ──╯ '],
        '4': [' │  │ ', ' │  │ ', ' ᛘ──┼ ', '    │ ', '    ᛘ '],
        '5': [' ᚴ─── ', ' │    ', ' ᛘ──╮ ', '    │ ', ' ᛘ──╯ '],
        '6': [' ᚴ──╮ ', ' │    ', ' ᚴ──╮ ', ' │  │ ', ' ᛘ──╯ '],
        '7': [' ᚴ──╮ ', '    │ ', '   ╱  ', '  ╱   ', ' ᛘ    '],
        '8': [' ᚴ──╮ ', ' │  │ ', ' ᚴ──ᛉ ', ' │  │ ', ' ᛘ──╯ '],
        '9': [' ᚴ──╮ ', ' │  │ ', ' ╰──ᛉ ', '    │ ', ' ᛘ──╯ '],
        ':': ['      ', '  ᛬   ', '      ', '  ᛬   ', '      ']
      }
    }
  };

  const DAY_NAMES = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  const MONTH_NAMES = [
    'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
  ];

  function toRomanYear(year) {
    const lookup = [
      ['M', 1000], ['CM', 900], ['D', 500], ['CD', 400],
      ['C', 100], ['XC', 90], ['L', 50], ['XL', 40],
      ['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1]
    ];
    let roman = '';
    let num = year;
    for (const [letter, val] of lookup) {
      while (num >= val) {
        roman += letter;
        num -= val;
      }
    }
    return roman || 'MMXXVI';
  }

  function setClockFontPreset(presetKey, save = true) {
    if (!CLOCK_FONT_PRESETS[presetKey]) presetKey = 'banner';
    state.clockFontPreset = presetKey;

    document.querySelectorAll('.clock-font-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.clockFont === presetKey);
    });

    const clockEl = document.getElementById('gothicClockDigits');
    if (clockEl) {
      clockEl.dataset.preset = '';
    }
    lastGothicSec = -1;
    updateGothicClock(0.016);

    if (save) saveSettings();
  }

  let lastGothicSec = -1;
  let lastDateStr = '';

  function updateGothicClock(dt) {
    if (!state.enableGothicClock) return;
    const widget = document.getElementById('gothicClockWidget');
    if (!widget || widget.classList.contains('hidden')) return;

    const preset = CLOCK_FONT_PRESETS[state.clockFontPreset] || CLOCK_FONT_PRESETS.banner;
    const clockEl = document.getElementById('gothicClockDigits');

    if (clockEl && clockEl.dataset.preset !== state.clockFontPreset) {
      clockEl.dataset.preset = state.clockFontPreset;
      clockEl.style.fontSize = preset.fontSize;
      clockEl.style.lineHeight = preset.lineHeight;
      clockEl.style.letterSpacing = preset.letterSpacing;
    }

    const now = new Date();
    const sec = now.getSeconds();

    if (sec !== lastGothicSec) {
      lastGothicSec = sec;

      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const timeStr = `${hours}:${mins}`;

      if (clockEl) {
        const rows = Array(preset.lines).fill('');
        for (let r = 0; r < preset.lines; r++) {
          for (let c = 0; c < timeStr.length; c++) {
            const ch = timeStr[c];
            const glyphRows = preset.digits[ch] || preset.digits['0'];
            rows[r] += glyphRows[r];
          }
        }
        clockEl.textContent = rows.join('\n');
      }

      const dateEl = document.getElementById('gothicDate');
      if (dateEl) {
        const romanYear = toRomanYear(now.getFullYear());
        const month = MONTH_NAMES[now.getMonth()];
        const day = now.getDate();
        const weekday = DAY_NAMES[now.getDay()];
        const dateStr = `${romanYear} • ${month} ${day} • ${weekday}`;
        if (dateStr !== lastDateStr) {
          lastDateStr = dateStr;
          dateEl.textContent = dateStr;
        }
      }
    }

    if (clockEl) {
      if (audioState.hasSignal && (audioState.beat > 0.35 || audioState.bass > 0.55)) {
        clockEl.classList.add('bass-hit');
      } else {
        clockEl.classList.remove('bass-hit');
      }
    }
  }

  // --------------------------------------------------------------------------
  // WIDGET 2: SYMMETRICAL HIGH-RES AUDIO SPECTRUM & CENTER MEDIA PREVIEW
  // --------------------------------------------------------------------------
  // WIDGET 2: SYMMETRICAL HIGH-RES AUDIO SPECTRUM & BURST PARTICLE SYSTEM
  // Affected by WebGL Lens Distortion & Chromatic Aberration
  // --------------------------------------------------------------------------
  const MAX_WING_BANDS = 512;
  const leftWingPeaks = new Float32Array(MAX_WING_BANDS);
  const rightWingPeaks = new Float32Array(MAX_WING_BANDS);
  const cachedLeftVals = new Float32Array(MAX_WING_BANDS);
  const cachedRightVals = new Float32Array(MAX_WING_BANDS);

  // Intrinsically Symmetrical Characters (Bilateral Horizontal & Vertical Symmetry)
  const SYMMETRICAL_PEAKS = ['✦', '◆', '❖', '◈', '✧', '¤', '•', '+', '×', '*'];
  const SYMMETRICAL_DENSITY = [' ', '·', '•', '¤', '⋄', '◇', '◈', '◆', '■', '█'];
  const SYMMETRICAL_STEMS = ['█', '▓', '║', '│', '¦', '|'];

  let activeTrackThumb = null;
  let cachedCharWidth = 5.72;
  let cachedWingBands = 135;
  let lastStatusStr = '';

  // Cached DOM element references to avoid repetitive query lookups in 60-144fps loop
  let specWidgetEl = null;
  let npTitleEl = null;
  let npArtistEl = null;
  let npThumbEl = null;
  let npAsciiArtEl = null;
  let specStatusEl = null;

  function recalculateSpectrumDimensions() {
    try {
      const testSpan = document.createElement('span');
      testSpan.style.fontFamily = "Consolas, 'Courier New', monospace";
      testSpan.style.fontSize = '9.5px';
      testSpan.style.visibility = 'hidden';
      testSpan.style.position = 'absolute';
      testSpan.textContent = 'MMMMMMMMMM';
      document.body.appendChild(testSpan);
      const measured = testSpan.getBoundingClientRect().width / 10;
      document.body.removeChild(testSpan);
      if (measured > 4 && measured < 10) cachedCharWidth = measured;
    } catch (_) {}

    // Fixed math based strictly on viewport width to prevent per-frame clientWidth layout feedback loops
    const totalW = window.innerWidth || (state && state.width) || 1920;
    const cardW = 290;
    const spacing = 72; // 40px grid gap (20*2) + 32px container padding (16*2)
    const availWingW = Math.max(180, (totalW - cardW - spacing) / 2);
    cachedWingBands = Math.max(36, Math.min(MAX_WING_BANDS, Math.floor(availWingW / cachedCharWidth)));
  }

  // Initialize spectrum dimensions once
  recalculateSpectrumDimensions();

  function getSpectrumWingBands() {
    return cachedWingBands;
  }

  function getSpectrumRows() {
    const targetH = (state && state.spectrumHeight) ? state.spectrumHeight : 240;
    return Math.max(16, Math.min(36, Math.round(targetH / 10)));
  }

  function sampleSpectrumInterpolated(normPos, audioLen) {
    if (!audioLen || audioLen <= 0) return 0;
    const curvePos = Math.pow(Math.max(0, Math.min(1, normPos)), 1.25);
    const floatIdx = curvePos * (audioLen - 1);
    const i0 = Math.floor(floatIdx);
    const i1 = Math.min(audioLen - 1, i0 + 1);
    const frac = floatIdx - i0;
    const s0 = audioState.spectrum[i0] || 0;
    const s1 = audioState.spectrum[i1] || 0;
    return s0 + (s1 - s0) * frac;
  }

  // --------------------------------------------------------------------------
  // HIGH-FREQUENCY BURST PARTICLE SYSTEM
  // Erupts symmetrical ASCII particles from frequencies that surpass high thresholds
  // Affected by WebGL lens curvature and chromatic dispersion
  // --------------------------------------------------------------------------
  class SpectrumParticleSystem {
    constructor() {
      this.particles = [];
      this.maxParticles = 160;
    }

    emit(x, y, vyBase, color, char) {
      if (this.particles.length >= this.maxParticles) return;
      this.particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 65,
        vy: vyBase + (Math.random() - 0.5) * 40,
        char: char || SYMMETRICAL_PEAKS[Math.floor(Math.random() * SYMMETRICAL_PEAKS.length)],
        color: color,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.65,
        size: 8.5 + Math.random() * 3.5
      });
    }

    emitBurst(x, yTop, yBottom, secCol, primCol) {
      const char = SYMMETRICAL_PEAKS[Math.floor(Math.random() * SYMMETRICAL_PEAKS.length)];
      const col = Math.random() > 0.25 ? secCol : primCol;
      // Shoot upwards from top peak
      this.emit(x, yTop, -85, col, char);
      this.emit(x, yTop, -55, secCol, char);
      // Shoot downwards from bottom peak
      this.emit(x, yBottom, 85, col, char);
      this.emit(x, yBottom, 55, secCol, char);
    }

    updateAndRender(ctx, dt) {
      if (this.particles.length === 0) return;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }

        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.94;
        p.vy *= 0.94;

        const alpha = Math.max(0, p.life / p.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.font = `bold ${p.size.toFixed(1)}px Consolas, monospace`;
        ctx.fillText(p.char, p.x, p.y);
      }

      ctx.restore();
    }
  }

  const spectrumParticles = new SpectrumParticleSystem();
  const lastBurstLeft = new Float32Array(MAX_WING_BANDS);
  const lastBurstRight = new Float32Array(MAX_WING_BANDS);

  // Render Symmetrical Spectrum Wings to offCtx BEFORE WebGL pass
  function renderHugeSpectrumToCanvas(ctx, dt) {
    if (!state.enableHugeSpectrum) return;
    if (!specWidgetEl) specWidgetEl = document.getElementById('hugeSpectrumWidget');
    if (!specWidgetEl || specWidgetEl.classList.contains('hidden')) return;

    const sensitivity = state.audioSensitivity || 1.0;
    const audioLen = audioState.spectrum.length;
    const peakDecay = dt * 4.0;
    const totalRows = getSpectrumRows();
    const halfRows = Math.max(8, Math.floor(totalRows / 2));
    const wingBands = getSpectrumWingBands();
    const now = performance.now();

    // 1. Calculate Frequency Amplitudes for Both Symmetrical Wings
    let maxValInFrame = 0.0;
    const highBurstThreshold = halfRows * 0.70;

    for (let b = 0; b < wingBands; b++) {
      // Left Wing: b = 0 is far left (Treble), b = wingBands - 1 is center-facing (Bass)
      const leftDistFromCenter = (wingBands - 1 - b) / (wingBands - 1);
      let lVal = sampleSpectrumInterpolated(leftDistFromCenter, audioLen);
      if (leftDistFromCenter < 0.22) {
        lVal *= (1.0 + (0.22 - leftDistFromCenter) * 3.8 * audioState.bass);
      }
      const lScaled = Math.min(halfRows, lVal * sensitivity * halfRows * 1.55);
      cachedLeftVals[b] = lScaled;
      if (lScaled > maxValInFrame) maxValInFrame = lScaled;
      if (lScaled >= leftWingPeaks[b]) {
        leftWingPeaks[b] = lScaled;
      } else {
        leftWingPeaks[b] = Math.max(0, leftWingPeaks[b] - peakDecay);
      }

      // Right Wing: b = 0 is center-facing (Bass), b = wingBands - 1 is far right (Treble)
      const rightDistFromCenter = b / (wingBands - 1);
      let rVal = sampleSpectrumInterpolated(rightDistFromCenter, audioLen);
      if (rightDistFromCenter < 0.22) {
        rVal *= (1.0 + (0.22 - rightDistFromCenter) * 3.8 * audioState.bass);
      }
      const rScaled = Math.min(halfRows, rVal * sensitivity * halfRows * 1.55);
      cachedRightVals[b] = rScaled;
      if (rScaled > maxValInFrame) maxValInFrame = rScaled;
      if (rScaled >= rightWingPeaks[b]) {
        rightWingPeaks[b] = rScaled;
      } else {
        rightWingPeaks[b] = Math.max(0, rightWingPeaks[b] - peakDecay);
      }
    }

    // 2. Measure screen coordinates & layout
    const npCardEl = document.getElementById('nowPlayingCard');
    const totalW = state.width || window.innerWidth || 1920;
    const totalH = state.height || window.innerHeight || 1080;
    let cardRect = null;
    if (npCardEl) {
      try {
        cardRect = npCardEl.getBoundingClientRect();
      } catch (_) {}
    }

    const cardLeft = (cardRect && cardRect.width > 0) ? cardRect.left : (totalW - 290) / 2;
    const cardRight = (cardRect && cardRect.width > 0) ? cardRect.right : (totalW + 290) / 2;
    const centerY = (cardRect && cardRect.height > 0) ? (cardRect.top + cardRect.height * 0.5) : (totalH - 82);

    const leftStartX = 24;
    const leftEndX = Math.max(leftStartX + 120, cardLeft - 18);
    const leftWingW = leftEndX - leftStartX;

    const rightStartX = cardRight + 18;
    const rightEndX = Math.max(rightStartX + 120, totalW - 24);
    const rightWingW = rightEndX - rightStartX;

    const charH = Math.max(7.5, Math.min(12.0, ((cardRect && cardRect.height > 0) ? cardRect.height * 0.72 : 72) / halfRows));
    const primAccent = (state.theme && state.theme.flowerThemes && state.theme.flowerThemes[0])
      ? state.theme.flowerThemes[0].outer
      : '#ff758f';
    const secAccent = (state.theme && state.theme.accentSecondary)
      ? state.theme.accentSecondary
      : '#00f5d4';

    const isAudioActive = audioState.hasSignal || audioState.energy > 0.002 || maxValInFrame > 0.02;

    // 3. Render Spectrum Wings directly to offCtx (Affected by WebGL Lens & Chroma)
    ctx.save();
    ctx.font = `bold ${Math.round(charH * 0.95)}px Consolas, 'Courier New', monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Left Wing
    const leftStepX = leftWingW / wingBands;
    for (let b = 0; b < wingBands; b++) {
      const bx = leftStartX + (b + 0.5) * leftStepX;
      const val = cachedLeftVals[b];
      const peak = leftWingPeaks[b];

      // Particle bursts on reaching high values
      if (val >= highBurstThreshold && now - lastBurstLeft[b] > 140) {
        lastBurstLeft[b] = now;
        spectrumParticles.emitBurst(bx, centerY - val * charH, centerY + val * charH, secAccent, primAccent);
      }

      if (isAudioActive) {
        // Mirrored column body
        const maxR = Math.min(halfRows - 1, Math.floor(val));
        for (let r = 0; r <= maxR; r++) {
          let ch = '│';
          if (val >= r + 0.9) {
            ch = (val - r < 1.8) ? '█' : (r % 2 === 0 ? '║' : '│');
          } else {
            const frac = val - r;
            const subIdx = Math.max(0, Math.min(SYMMETRICAL_DENSITY.length - 1, Math.floor(frac * SYMMETRICAL_DENSITY.length)));
            ch = SYMMETRICAL_DENSITY[subIdx];
          }
          const yTop = centerY - (r + 0.5) * charH;
          const yBot = centerY + (r + 0.5) * charH;
          ctx.fillStyle = primAccent;
          ctx.fillText(ch, bx, yTop);
          ctx.fillText(ch, bx, yBot);
        }

        // Peak Symmetrical Glyph
        if (peak > val + 0.25) {
          const peakCh = SYMMETRICAL_PEAKS[b % SYMMETRICAL_PEAKS.length];
          const yPeakTop = centerY - (peak + 0.5) * charH;
          const yPeakBot = centerY + (peak + 0.5) * charH;
          ctx.fillStyle = secAccent;
          ctx.fillText(peakCh, bx, yPeakTop);
          ctx.fillText(peakCh, bx, yPeakBot);
        }
      } else {
        // Idle ambient horizon
        ctx.fillStyle = hexToRgba(primAccent, 0.28);
        ctx.fillText('·', bx, centerY);
      }
    }

    // Right Wing
    const rightStepX = rightWingW / wingBands;
    for (let b = 0; b < wingBands; b++) {
      const bx = rightStartX + (b + 0.5) * rightStepX;
      const val = cachedRightVals[b];
      const peak = rightWingPeaks[b];

      // Particle bursts on reaching high values
      if (val >= highBurstThreshold && now - lastBurstRight[b] > 140) {
        lastBurstRight[b] = now;
        spectrumParticles.emitBurst(bx, centerY - val * charH, centerY + val * charH, secAccent, primAccent);
      }

      if (isAudioActive) {
        // Mirrored column body
        const maxR = Math.min(halfRows - 1, Math.floor(val));
        for (let r = 0; r <= maxR; r++) {
          let ch = '│';
          if (val >= r + 0.9) {
            ch = (val - r < 1.8) ? '█' : (r % 2 === 0 ? '║' : '│');
          } else {
            const frac = val - r;
            const subIdx = Math.max(0, Math.min(SYMMETRICAL_DENSITY.length - 1, Math.floor(frac * SYMMETRICAL_DENSITY.length)));
            ch = SYMMETRICAL_DENSITY[subIdx];
          }
          const yTop = centerY - (r + 0.5) * charH;
          const yBot = centerY + (r + 0.5) * charH;
          ctx.fillStyle = primAccent;
          ctx.fillText(ch, bx, yTop);
          ctx.fillText(ch, bx, yBot);
        }

        // Peak Symmetrical Glyph
        if (peak > val + 0.25) {
          const peakCh = SYMMETRICAL_PEAKS[b % SYMMETRICAL_PEAKS.length];
          const yPeakTop = centerY - (peak + 0.5) * charH;
          const yPeakBot = centerY + (peak + 0.5) * charH;
          ctx.fillStyle = secAccent;
          ctx.fillText(peakCh, bx, yPeakTop);
          ctx.fillText(peakCh, bx, yPeakBot);
        }
      } else {
        // Idle ambient horizon
        ctx.fillStyle = hexToRgba(primAccent, 0.28);
        ctx.fillText('·', bx, centerY);
      }
    }

    ctx.restore();

    // 4. Update and render bursting particles to offCtx
    spectrumParticles.updateAndRender(ctx, dt);
  }

  // Update Media Card and Non-Wiggling Footer in DOM
  function updateHugeSpectrumMediaAndFooter(dt) {
    if (!state.enableHugeSpectrum) return;
    if (!specWidgetEl) specWidgetEl = document.getElementById('hugeSpectrumWidget');
    if (!specWidgetEl || specWidgetEl.classList.contains('hidden')) return;

    // 1. Update Center Now Playing Card
    if (!npTitleEl) npTitleEl = document.getElementById('nowPlayingTitle');
    if (!npArtistEl) npArtistEl = document.getElementById('nowPlayingArtist');
    if (!npThumbEl) npThumbEl = document.getElementById('nowPlayingThumb');
    if (!npAsciiArtEl) npAsciiArtEl = document.getElementById('nowPlayingAsciiArt');

    const isMediaActive = currentTrackData.isPlaying || (audioState.hasSignal && audioState.energy > 0.05);

    if (isMediaActive) {
      currentTrackData.elapsed += dt;

      if (npTitleEl) npTitleEl.textContent = currentTrackData.title !== 'No Media Active' ? currentTrackData.title : 'Live Audio Stream';
      if (npArtistEl) npArtistEl.textContent = currentTrackData.artist !== 'Awaiting Audio Stream' ? (currentTrackData.album ? `${currentTrackData.artist} • ${currentTrackData.album}` : currentTrackData.artist) : 'System Resonance';

      if (npThumbEl && npAsciiArtEl) {
        if (currentTrackData.thumbnail) {
          if (activeTrackThumb !== currentTrackData.thumbnail) {
            activeTrackThumb = currentTrackData.thumbnail;
            npThumbEl.src = 'data:image/jpeg;base64,' + currentTrackData.thumbnail;
          }
          if (npThumbEl.classList.contains('hidden')) npThumbEl.classList.remove('hidden');
          if (!npAsciiArtEl.classList.contains('hidden')) npAsciiArtEl.classList.add('hidden');
        } else {
          if (activeTrackThumb !== null) {
            activeTrackThumb = null;
            npThumbEl.src = '';
          }
          if (!npThumbEl.classList.contains('hidden')) npThumbEl.classList.add('hidden');
          if (npAsciiArtEl.classList.contains('hidden')) npAsciiArtEl.classList.remove('hidden');
        }
      }
    } else {
      if (npTitleEl && npTitleEl.textContent !== 'No Media Active') npTitleEl.textContent = 'No Media Active';
      if (npArtistEl && npArtistEl.textContent !== 'Awaiting Audio Stream') npArtistEl.textContent = 'Awaiting Audio Stream';
      if (activeTrackThumb !== null) {
        activeTrackThumb = null;
        if (npThumbEl) npThumbEl.src = '';
      }
      if (npThumbEl && !npThumbEl.classList.contains('hidden')) npThumbEl.classList.add('hidden');
      if (npAsciiArtEl && npAsciiArtEl.classList.contains('hidden')) npAsciiArtEl.classList.remove('hidden');
    }

    // 2. Update Gothic Spectrum Footer with fixed-width padded metrics (ZERO wiggle!)
    if (!specStatusEl) specStatusEl = document.getElementById('hugeSpectrumStatus');
    if (specStatusEl) {
      let statusStr = '';
      if (audioState.hasSignal && (performance.now() - audioState.lastUpdate < 2500)) {
        const energyPct = Math.min(100, Math.max(0, Math.round(audioState.energy * 100)));
        const bassPct = Math.min(100, Math.max(0, Math.round(audioState.bass * 100)));
        const bassStr = String(bassPct).padStart(3, ' ') + '%';
        const energyStr = String(energyPct).padStart(3, ' ') + '%';
        const tag = (currentTrackData.isPlaying && currentTrackData.title !== 'No Media Active')
          ? currentTrackData.title.toUpperCase().slice(0, 26)
          : 'ARCHITECTURAL RESONANCE';
        statusStr = `† ─── ❖ ─── ${tag} • BASS: ${bassStr} • ENERGY: ${energyStr} ─── ❖ ─── †`;
      } else {
        statusStr = '† ─── ❖ ─── GOTHIC CADENCE • AMBIENT HARMONICS ─── ❖ ─── †';
      }
      if (statusStr !== lastStatusStr) {
        lastStatusStr = statusStr;
        specStatusEl.textContent = statusStr;
      }
    }
  }

  // --------------------------------------------------------------------------
  // WIDGETS 4, 5 & 6: ASCII SYSTEM STATUS (WIFI, BLUETOOTH & BATTERY)
  // --------------------------------------------------------------------------
  let lastSystemStatusFetch = 0;
  let systemStatusData = {
    wifi: { ssid: 'Steklish', status: 'ONLINE', signal: 85, bars: '[████]' },
    bluetooth: { enabled: true, device: 'No Device', status: 'STANDBY' },
    battery: { percent: 100, charging: true, status: 'CHARGED', bars: '[████]' }
  };

  // Browser Native Battery API Integration (Real-time events)
  if (typeof navigator !== 'undefined' && navigator.getBattery) {
    try {
      navigator.getBattery().then(b => {
        function updateFromNativeBattery() {
          const pct = Math.round(b.level * 100);
          const isCharging = b.charging;
          let bars = '[████]';
          if (pct >= 80) bars = '[████]';
          else if (pct >= 60) bars = '[███░]';
          else if (pct >= 40) bars = '[██░░]';
          else if (pct >= 20) bars = '[█░░░]';
          else bars = '[░░░░]';
          systemStatusData.battery = {
            percent: pct,
            charging: isCharging,
            status: isCharging ? (pct >= 98 ? 'CHARGED' : 'CHARGING') : 'DISCHARGING',
            bars: bars
          };
          renderSystemStatusWidgets();
        }
        updateFromNativeBattery();
        b.addEventListener('levelchange', updateFromNativeBattery);
        b.addEventListener('chargingchange', updateFromNativeBattery);
      }).catch(() => {});
    } catch (_) {}
  }

  function updateSystemStatusWidgets() {
    if (!state.enableWifiWidget && !state.enableBluetoothWidget && !state.enableBatteryWidget && !state.enableStorageWidget) return;
    const now = performance.now();
    if (now - lastSystemStatusFetch > 1800) {
      lastSystemStatusFetch = now;
      try {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', 'http://127.0.0.1:28751/api/system_status', true);
        xhr.timeout = 1500;
        xhr.onload = function() {
          if (xhr.status === 200 && xhr.responseText) {
            try {
              const parsed = JSON.parse(xhr.responseText);
              if (parsed && parsed.wifi) {
                systemStatusData = parsed;
                renderSystemStatusWidgets();
                return;
              }
            } catch (_) {}
          }
          fallbackLocalFileStatus();
        };
        xhr.onerror = function() {
          fallbackLocalFileStatus();
        };
        xhr.send(null);
      } catch (_) {
        fallbackLocalFileStatus();
      }
    }
  }

  function fallbackLocalFileStatus() {
    try {
      const xhr = new XMLHttpRequest();
      xhr.open('GET', 'system_status.json?t=' + Date.now(), true);
      xhr.timeout = 1500;
      xhr.onload = function() {
        if (xhr.status === 200 || xhr.status === 0) {
          try {
            const parsed = JSON.parse(xhr.responseText);
            if (parsed && parsed.wifi) {
              systemStatusData = parsed;
              renderSystemStatusWidgets();
              return;
            }
          } catch (_) {}
        }
        fallbackBrowserSystemStatus();
      };
      xhr.onerror = function() {
        fallbackBrowserSystemStatus();
      };
      xhr.send(null);
    } catch (_) {
      fallbackBrowserSystemStatus();
    }
  }

  function fallbackBrowserSystemStatus() {
    const isOnline = navigator.onLine;
    systemStatusData.wifi.status = isOnline ? 'ONLINE' : 'OFFLINE';
    systemStatusData.wifi.bars = isOnline ? '[████]' : '[░░░░]';
    if (!systemStatusData.wifi.ssid || systemStatusData.wifi.ssid === 'Wi-Fi') {
      systemStatusData.wifi.ssid = isOnline ? 'Connected' : 'Disconnected';
    }
    renderSystemStatusWidgets();
  }

  function generateStorageRadialArt(storage) {
    const drives = (storage && storage.drives && storage.drives.length > 0)
      ? storage.drives
      : [
          { drive: 'C:', mount: 'C:\\', fstype: 'NTFS', used_gb: 265.7, total_gb: 292.0, percent: 91 },
          { drive: 'D:', mount: 'D:\\', fstype: 'exFAT', used_gb: 877.3, total_gb: 931.5, percent: 94 }
        ];
    const totalUsed = storage ? (storage.total_used_gb || 1143.0) : 1143.0;
    const totalCap = storage ? (storage.total_cap_gb || 1223.5) : 1223.5;
    const totalPct = storage ? (storage.total_percent || 93) : 93;
    const totalFree = Math.max(0, totalCap - totalUsed);

    function makeBar(pct, length = 24, isSec = false) {
      const fill = Math.max(0, Math.min(length, Math.round(pct * length / 100)));
      const empty = length - fill;
      const fillCls = isSec ? 'storage-bar-fill-sec' : 'storage-bar-fill';
      return `<span class="${fillCls}">${'▰'.repeat(fill)}</span><span class="storage-bar-empty">${'▱'.repeat(empty)}</span>`;
    }

    const c = drives[0] || { drive: 'C:', percent: 91, used_gb: 265.7, total_gb: 292.0 };
    const d = drives[1] || { drive: 'D:', percent: 94, used_gb: 877.3, total_gb: 931.5 };
    const c_free = Math.max(0, c.total_gb - c.used_gb);
    const d_free = Math.max(0, d.total_gb - d.used_gb);

    const c_bar = makeBar(c.percent, 24, false);
    const d_bar = makeBar(d.percent, 24, true);

    // Map partition strip (20 chars total)
    const c_part_len = Math.max(2, Math.min(18, Math.round(c.total_gb / totalCap * 20)));
    const d_part_len = 20 - c_part_len;
    const c_part_fill = Math.round(c.percent * c_part_len / 100);
    const d_part_fill = Math.round(d.percent * d_part_len / 100);

    const strip = `[<span class="storage-bar-fill">${'▰'.repeat(c_part_fill)}${'▱'.repeat(c_part_len - c_part_fill)}</span><span class="storage-divider">│</span><span class="storage-bar-fill-sec">${'▰'.repeat(d_part_fill)}${'▱'.repeat(d_part_len - d_part_fill)}</span>]`;

    const c_used_str = `${Number(c.used_gb).toFixed(1)} / ${Number(c.total_gb).toFixed(1)} GB`;
    const d_used_str = `${Number(d.used_gb).toFixed(1)} / ${Number(d.total_gb).toFixed(1)} GB`;
    const pool_used_str = `${Number(totalUsed).toFixed(1)} / ${Number(totalCap).toFixed(1)} GB`;

    const lines = [
      `<span class="storage-title">          † STORAGE REPOSITORY • MMXXVI †          </span>`,
      `<span class="storage-divider">─── DRIVE ──────── ALLOCATION ──────── CAPACITY ───</span>`,
      `<span class="storage-drive-tag">  ☩ ${c.drive} SYSTEM    </span><span class="storage-pct-hl">[${c.percent}%]</span>             <span class="storage-cap">${c_used_str.padStart(16, ' ')}</span>`,
      `    <span class="storage-bar-bracket">├</span>${c_bar}<span class="storage-bar-bracket">┤</span>         <span class="storage-free-badge">[${c_free.toFixed(1)}G FREE]</span>`,
      ``,
      `<span class="storage-drive-tag-sec">  ☩ ${d.drive} STORAGE   </span><span class="storage-pct-hl">[${d.percent}%]</span>             <span class="storage-cap">${d_used_str.padStart(16, ' ')}</span>`,
      `    <span class="storage-bar-bracket">├</span>${d_bar}<span class="storage-bar-bracket">┤</span>         <span class="storage-free-badge">[${d_free.toFixed(1)}G FREE]</span>`,
      `<span class="storage-divider">───────────────────────────────────────────────────</span>`,
      `<span class="storage-pool-lbl">  ◈ POOL:</span> <span class="storage-cap">${pool_used_str}</span>     <span class="storage-pool-stat">[${totalPct}% • ${totalFree.toFixed(1)}G FREE]</span>`,
      `<span class="storage-pool-lbl">  ◈ MAP: </span> ${strip}   <span class="storage-cap">C:${c.percent}%</span> <span class="storage-divider">│</span> <span class="storage-pool-lbl">D:${d.percent}%</span>`
    ];
    return lines.join('\n');
  }

  function generatePerformanceArt(perf) {
    const p = perf || {};
    const cpu = p.cpu || { percent: 15, threads: 12, cores: 6, freq_ghz: 3.0 };
    const mem = p.memory || { percent: 50, used_gb: 7.7, total_gb: 15.4, free_gb: 7.7 };
    const gpu = p.gpu || { available: false, name: 'GPU', percent: 0, used_gb: 0, total_gb: 4, temp_c: 50 };
    const swp = p.swap || { percent: 1, used_gb: 0.1, total_gb: 10.0, free_gb: 9.9 };

    function makeBar(pct, length = 24, cls = 'perf-bar-fill') {
      const fill = Math.max(0, Math.min(length, Math.round(pct * length / 100)));
      const empty = length - fill;
      return `<span class="${cls}">${'▰'.repeat(fill)}</span><span class="perf-bar-empty">${'▱'.repeat(empty)}</span>`;
    }

    const cpu_pct = Math.max(0, Math.min(100, Math.round(cpu.percent || 0)));
    const mem_pct = Math.max(0, Math.min(100, Math.round(mem.percent || 0)));
    const gpu_pct = Math.max(0, Math.min(100, Math.round(gpu.percent || 0)));
    const swp_pct = Math.max(0, Math.min(100, Math.round(swp.percent || 0)));

    const cpu_bar = makeBar(cpu_pct, 24, 'perf-bar-fill');
    const mem_bar = makeBar(mem_pct, 24, 'perf-bar-fill-sec');
    const third_bar = gpu.available
      ? makeBar(gpu_pct, 24, 'perf-bar-fill-tri')
      : makeBar(swp_pct, 24, 'perf-bar-fill-tri');

    const cpu_cap = `${cpu.threads || 12} THREADS [${(cpu.freq_ghz || 3.0).toFixed(2)}G]`.padStart(22, ' ');
    const mem_cap = `${Number(mem.used_gb || 7.7).toFixed(1)} / ${Number(mem.total_gb || 15.4).toFixed(1)} GB`.padStart(22, ' ');
    const third_cap = gpu.available
      ? `${Number(gpu.used_gb || 0.0).toFixed(1)} / ${Number(gpu.total_gb || 4.0).toFixed(1)} GB`.padStart(22, ' ')
      : `${Number(swp.used_gb || 0.1).toFixed(1)} / ${Number(swp.total_gb || 10.0).toFixed(1)} GB`.padStart(22, ' ');

    const cpu_badge = `[${cpu.threads || 12}T ACTIVE]`.padStart(21, ' ');
    const mem_free = Math.max(0, (mem.total_gb || 15.4) - (mem.used_gb || 7.7));
    const mem_badge = `[${mem_free.toFixed(1)}G FREE]`.padStart(21, ' ');
    const third_badge = gpu.available
      ? `[${gpu.name ? gpu.name.substring(0, 7) : 'GPU'} • ${gpu.temp_c || 50}°C]`.padStart(21, ' ')
      : `[${(swp.free_gb || 9.9).toFixed(1)}G FREE]`.padStart(21, ' ');

    const third_tag = gpu.available
      ? `<span class="perf-unit-tag-tri">  ☩ GPU COMPUTE  </span>`
      : `<span class="perf-unit-tag-tri">  ☩ SWP STORAGE  </span>`;

    // Map strip: 10 chars CPU, 10 chars RAM
    const c_fill = Math.round(cpu_pct * 10 / 100);
    const m_fill = Math.round(mem_pct * 10 / 100);
    const strip = `[<span class="perf-bar-fill">${'▰'.repeat(c_fill)}${'▱'.repeat(10 - c_fill)}</span><span class="perf-divider">│</span><span class="perf-bar-fill-sec">${'▰'.repeat(m_fill)}${'▱'.repeat(10 - m_fill)}</span>]`;

    const l12_left = `  ◈ LOAD: CPU ${cpu_pct}% • RAM ${mem_pct}%`;
    const cadence_badge = (cpu_pct > 80 || mem_pct > 90) ? '[CADENCE: HEAVY]' : (cpu_pct > 40 ? '[CADENCE: ACTIVE]' : '[CADENCE: NOMINAL]');
    const l12_right = cadence_badge.padStart(51 - l12_left.length, ' ');

    const lines = [
      `<span class="perf-title">          † PERFORMANCE MATRIX • MMXXVI †          </span>`,
      `<span class="perf-divider">─── UNIT ───────── ALLOCATION ──────── CAPACITY ───</span>`,
      `<span class="perf-unit-tag">  ☩ CPU LOAD     </span><span class="perf-pct-hl">[${String(cpu_pct).padStart(2, ' ')}%]</span>     <span class="perf-cap">${cpu_cap}</span>`,
      `    <span class="perf-bar-bracket">├</span>${cpu_bar}<span class="perf-bar-bracket">┤</span><span class="perf-badge">${cpu_badge}</span>`,
      ``,
      `<span class="perf-unit-tag-sec">  ☩ RAM MEMORY   </span><span class="perf-pct-hl">[${String(mem_pct).padStart(2, ' ')}%]</span>     <span class="perf-cap">${mem_cap}</span>`,
      `    <span class="perf-bar-bracket">├</span>${mem_bar}<span class="perf-bar-bracket">┤</span><span class="perf-badge">${mem_badge}</span>`,
      ``,
      `${third_tag}<span class="perf-pct-hl">[${String(gpu.available ? gpu_pct : swp_pct).padStart(2, ' ')}%]</span>     <span class="perf-cap">${third_cap}</span>`,
      `    <span class="perf-bar-bracket">├</span>${third_bar}<span class="perf-bar-bracket">┤</span><span class="perf-badge">${third_badge}</span>`,
      `<span class="perf-divider">───────────────────────────────────────────────────</span>`,
      `<span class="perf-pool-lbl">${l12_left}</span><span class="perf-pool-stat">${l12_right}</span>`,
      `<span class="perf-pool-lbl">  ◈ MAP: </span> ${strip}   <span class="perf-cap">CPU:${cpu_pct}%</span> <span class="perf-divider">│</span> <span class="perf-pool-lbl">RAM:${mem_pct}%</span>`
    ];
    return lines.join('\n');
  }

  function renderSystemStatusWidgets() {
    const wifiWidget = document.getElementById('wifiWidget');
    if (wifiWidget) {
      wifiWidget.classList.toggle('hidden', !state.enableWifiWidget);
      const barsEl = document.getElementById('wifiBars');
      const ssidEl = document.getElementById('wifiSsid');
      const statusEl = document.getElementById('wifiStatus');
      if (barsEl) barsEl.textContent = systemStatusData.wifi.bars || '[████]';
      if (ssidEl) ssidEl.textContent = systemStatusData.wifi.ssid || 'Wi-Fi';
      if (statusEl) statusEl.textContent = `${systemStatusData.wifi.status || 'ONLINE'} • ${systemStatusData.wifi.signal || 85}%`;
    }

    const btWidget = document.getElementById('bluetoothWidget');
    if (btWidget) {
      btWidget.classList.toggle('hidden', !state.enableBluetoothWidget);
      const badgeEl = document.getElementById('btBadge');
      const devEl = document.getElementById('btDevice');
      const statusEl = document.getElementById('btStatus');
      const bt = systemStatusData.bluetooth || {};
      const isEnabled = (bt.enabled !== false);
      const isConnected = (bt.status === 'CONNECTED' || (bt.status && bt.status.includes('CONNECTED'))) && bt.device && bt.device !== 'No Device' && bt.device !== 'Ready';

      if (!isEnabled || bt.status === 'OFF') {
        if (badgeEl) badgeEl.textContent = '[OFF]';
        if (devEl) devEl.textContent = 'Bluetooth Off';
        if (statusEl) statusEl.textContent = 'DISABLED';
      } else if (isConnected) {
        if (badgeEl) badgeEl.textContent = '[PAIRED]';
        if (devEl) devEl.textContent = bt.device;
        if (statusEl) statusEl.textContent = bt.status || 'CONNECTED';
      } else {
        if (badgeEl) badgeEl.textContent = '[STANDBY]';
        if (devEl) devEl.textContent = 'No Device';
        if (statusEl) statusEl.textContent = 'STANDBY';
      }
    }

    const battWidget = document.getElementById('batteryWidget');
    if (battWidget) {
      battWidget.classList.toggle('hidden', !state.enableBatteryWidget);
      const barsEl = document.getElementById('batteryBars');
      const pctEl = document.getElementById('batteryPercent');
      const statusEl = document.getElementById('batteryStatus');
      const batt = systemStatusData.battery || {};
      const pct = (batt.percent !== undefined) ? batt.percent : 100;
      const isCharging = (batt.charging !== undefined) ? batt.charging : true;
      let bars = batt.bars;
      if (!bars) {
        if (pct >= 80) bars = '[████]';
        else if (pct >= 60) bars = '[███░]';
        else if (pct >= 40) bars = '[██░░]';
        else if (pct >= 20) bars = '[█░░░]';
        else bars = '[░░░░]';
      }
      let statusDesc = batt.status;
      if (!statusDesc) {
        statusDesc = isCharging ? (pct >= 98 ? 'CHARGED • AC' : 'CHARGING • AC') : 'DISCHARGING';
      } else if (isCharging && !statusDesc.includes('AC')) {
        statusDesc += ' • AC';
      }
      if (barsEl) barsEl.textContent = bars;
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (statusEl) statusEl.textContent = statusDesc;
    }

    // Storage Status Widget
    const storageWidget = document.getElementById('storageWidget');
    if (storageWidget) {
      storageWidget.classList.toggle('hidden', !state.enableStorageWidget);
      const storageData = systemStatusData.storage || {
        drives: [
          { drive: 'C:', used_gb: 262.8, total_gb: 292.0, percent: 90 },
          { drive: 'D:', used_gb: 877.3, total_gb: 931.5, percent: 94 }
        ],
        total_used_gb: 1140.1,
        total_cap_gb: 1223.5,
        total_percent: 93
      };
      const radialEl = document.getElementById('storageRadialArt');
      if (radialEl) radialEl.innerHTML = generateStorageRadialArt(storageData);
    }

    // Performance Status Widget
    const perfWidget = document.getElementById('perfWidget');
    if (perfWidget) {
      perfWidget.classList.toggle('hidden', !state.enablePerfWidget);
      const perfData = systemStatusData.performance || {
        cpu: { percent: 15, threads: 12, cores: 6, freq_ghz: 3.0 },
        memory: { percent: 50, used_gb: 7.7, total_gb: 15.4, free_gb: 7.7 },
        gpu: { available: true, name: 'GTX 1650 Ti', percent: 0, used_gb: 0.0, total_gb: 4.0, temp_c: 55 }
      };
      const perfArtEl = document.getElementById('perfRadialArt');
      if (perfArtEl) perfArtEl.innerHTML = generatePerformanceArt(perfData);
    }
  }

  // --------------------------------------------------------------------------
  // WIDGET 3: ASCII GOTHIC CALENDAR (TOP LEFT)
  // --------------------------------------------------------------------------
  let lastCalendarDay = -1;

  function updateGothicCalendar() {
    if (!state.enableCalendar) return;
    const widget = document.getElementById('gothicCalendarWidget');
    if (!widget || widget.classList.contains('hidden')) return;

    const now = new Date();
    const curDay = now.getDate();
    const curMonth = now.getMonth();
    const curYear = now.getFullYear();

    if (curDay === lastCalendarDay) return;
    lastCalendarDay = curDay;

    const calDisplay = document.getElementById('gothicCalendarDisplay');
    if (!calDisplay) return;

    const monthName = MONTH_NAMES[curMonth] || 'NOVEMBER';
    const romanYear = toRomanYear(curYear);

    const firstDay = new Date(curYear, curMonth, 1).getDay();
    const startOffset = (firstDay === 0 ? 6 : firstDay - 1); // Monday start
    const totalDays = new Date(curYear, curMonth + 1, 0).getDate();

    let html = '';
    html += '<span class="cal-title">      † ' + monthName + ' • ' + romanYear + ' †</span>\n';
    html += '<span class="cal-divider">─── ❖ ─── ❖ ─── ❖ ─── ❖ ─── ❖ ───</span>\n';
    html += '<span class="cal-weekdays">  MO   TU   WE   TH   FR  </span><span class="cal-weekend"> SA   SU</span>\n';
    html += '<span class="cal-divider">  ──   ──   ──   ──   ──   ──   ──</span>\n';

    let currentLine = '';
    for (let i = 0; i < startOffset; i++) {
      currentLine += '     ';
    }

    for (let d = 1; d <= totalDays; d++) {
      const isToday = (d === curDay);
      const dayOfWeek = (startOffset + d - 1) % 7;
      const dStr = (d < 10 ? ' ' + d : '' + d);

      let cell = '';
      if (isToday) {
        cell = '<span class="cal-today">[' + dStr + ']</span> ';
      } else if (dayOfWeek >= 5) {
        cell = '<span class="cal-weekend"> ' + dStr + '  </span>';
      } else {
        cell = ' ' + dStr + '  ';
      }
      currentLine += cell;

      if (dayOfWeek === 6 || d === totalDays) {
        html += currentLine + '\n';
        currentLine = '';
      }
    }

    html += '<span class="cal-divider">─── ❖ ─── ❖ ─── ❖ ─── ❖ ─── ❖ ───</span>\n';
    html += '<span class="cal-footer">      † TEMPORAL CALENDAR †</span>';

    calDisplay.innerHTML = html;
  }

  function setupEvents() {
    window.addEventListener('resize', handleResize);

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    window.addEventListener('mousemove', (e) => {
      if (e.pointerType === undefined) handlePointerMove(e);
    });
    window.addEventListener('mousedown', (e) => {
      if (e.pointerType === undefined) handlePointerDown(e);
    });
    window.addEventListener('mouseup', (e) => {
      if (e.pointerType === undefined) handlePointerUp(e);
    });

    window.addEventListener('keydown', (e) => {
      const key = e.key.toLowerCase();
      if (key === 'h') toggleHud(undefined, true);
      else if (key === 'w') {
        state.enableGothicClock = !state.enableGothicClock;
        const clockToggle = document.getElementById('gothicClockToggle');
        if (clockToggle) clockToggle.checked = state.enableGothicClock;
        applyWidgetVisibility();
        saveSettings();
      }
      else if (key === 'k') {
        state.enableCalendar = !state.enableCalendar;
        const calToggle = document.getElementById('calendarToggle');
        if (calToggle) calToggle.checked = state.enableCalendar;
        applyWidgetVisibility();
        saveSettings();
      }
      else if (key === 'c') clearAll();
      else if (key === '1') applyTheme('sakura', true);
      else if (key === '2') applyTheme('cyber', true);
      else if (key === '3') applyTheme('matrix', true);
      else if (key === '4') applyTheme('lotus', true);
      else if (key === '5') applyTheme('sunset', true);
      else if (key === '6') applyTheme('zen', true);
      else if (key === '7') applyTheme('vaporwave', true);
      else if (key === '8') applyTheme('nebula', true);
      else if (key === '9') applyTheme('emerald', true);
      else if (key === '0') applyTheme('crimson', true);
      else if (key === '-' || key === '_') applyTheme('amber', true);
    });

    document.getElementById('toggleHudBtn').addEventListener('click', () => toggleHud(false, true));
    floatingPill.addEventListener('click', () => toggleHud(true, true));

    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.theme, true));
    });

    function setFlowerShape(species, save = true) {
      state.flowerShapePreset = species || 'all';
      document.querySelectorAll('.species-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.species === state.flowerShapePreset);
      });
      if (save) saveSettings();
    }

    document.querySelectorAll('.species-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        setFlowerShape(btn.dataset.species, true);
      });
    });

    const maxFlowersSlider = document.getElementById('maxFlowersSlider');
    const maxFlowersDisplay = document.getElementById('maxFlowersDisplay');
    if (maxFlowersSlider && maxFlowersDisplay) {
      maxFlowersSlider.value = state.maxFlowers || 5;
      maxFlowersDisplay.textContent = `${state.maxFlowers || 5}`;
      maxFlowersSlider.addEventListener('input', (e) => {
        state.maxFlowers = parseInt(e.target.value, 10);
        maxFlowersDisplay.textContent = `${state.maxFlowers}`;
        saveSettings();
      });
    }

    // Initialize controls to match loaded state
    setGlyphStyle('classic', false);
    setFlowerShape(state.flowerShapePreset || 'all', false);
    toggleHud(state.hudVisible, false);

    const lensToggle = document.getElementById('lensToggle');
    if (lensToggle) {
      lensToggle.checked = state.enableLens;
      lensToggle.addEventListener('change', (e) => {
        state.enableLens = e.target.checked;
        saveSettings();
      });
    }

    const autoZoomToggle = document.getElementById('autoZoomToggle');
    if (autoZoomToggle) {
      autoZoomToggle.checked = state.autoLensZoom !== false;
      autoZoomToggle.addEventListener('change', (e) => {
        state.autoLensZoom = e.target.checked;
        saveSettings();
      });
    }

    const chromaToggle = document.getElementById('chromaToggle');
    if (chromaToggle) {
      chromaToggle.checked = state.enableChroma;
      chromaToggle.addEventListener('change', (e) => {
        state.enableChroma = e.target.checked;
        saveSettings();
      });
    }

    const chromaSlider = document.getElementById('chromaSlider');
    const chromaDisplay = document.getElementById('chromaDisplay');
    if (chromaSlider && chromaDisplay) {
      const cVal = Math.round((state.chromaIntensity || 1.20) * 100);
      chromaSlider.value = cVal;
      chromaDisplay.textContent = `${cVal}%`;
      chromaSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.chromaIntensity = val / 100;
        chromaDisplay.textContent = `${val}%`;
        saveSettings();
      });
    }

    const audioReactToggle = document.getElementById('audioReactToggle');
    if (audioReactToggle) {
      audioReactToggle.checked = state.enableAudioReact;
      audioReactToggle.addEventListener('change', (e) => {
        state.enableAudioReact = e.target.checked;
        saveSettings();
      });
    }

    const audioSensSlider = document.getElementById('audioSensSlider');
    const audioSensDisplay = document.getElementById('audioSensDisplay');
    if (audioSensSlider && audioSensDisplay) {
      const sVal = Math.round((state.audioSensitivity || 1.0) * 100);
      audioSensSlider.value = sVal;
      audioSensDisplay.textContent = `${sVal}%`;
      audioSensSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.audioSensitivity = val / 100;
        audioSensDisplay.textContent = `${val}%`;
        saveSettings();
      });
    }

    const godRaysToggle = document.getElementById('godRaysToggle');
    if (godRaysToggle) {
      godRaysToggle.checked = state.enableGodRays;
      godRaysToggle.addEventListener('change', (e) => {
        state.enableGodRays = e.target.checked;
        saveSettings();
      });
    }

    const godRaysSlider = document.getElementById('godRaysSlider');
    const godRaysDisplay = document.getElementById('godRaysDisplay');
    if (godRaysSlider && godRaysDisplay) {
      const grVal = Math.round((state.godRaysIntensity || 0.45) * 100);
      godRaysSlider.value = grVal;
      godRaysDisplay.textContent = `${grVal}%`;
      godRaysSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.godRaysIntensity = val / 100;
        godRaysDisplay.textContent = `${val}%`;
        saveSettings();
      });
    }

    const screenDamageSlider = document.getElementById('screenDamageSlider');
    const screenDamageDisplay = document.getElementById('screenDamageDisplay');
    if (screenDamageSlider && screenDamageDisplay) {
      const dmgVal = Math.round((state.screenDamageOpacity !== undefined ? state.screenDamageOpacity : 0.10) * 100);
      screenDamageSlider.value = dmgVal;
      screenDamageDisplay.textContent = `${dmgVal}%`;
      screenDamageSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.screenDamageOpacity = val / 100;
        screenDamageDisplay.textContent = `${val}%`;
        const dmgEl = document.getElementById('screenDamageOverlay');
        const dmg2El = document.getElementById('screenDamageOverlay2');
        if (dmgEl) dmgEl.style.opacity = state.screenDamageOpacity;
        if (dmg2El) dmg2El.style.opacity = state.screenDamageOpacity;
        saveSettings();
      });
    }

    const noiseOverlaySlider = document.getElementById('noiseOverlaySlider');
    const noiseOverlayDisplay = document.getElementById('noiseOverlayDisplay');
    if (noiseOverlaySlider && noiseOverlayDisplay) {
      const nVal = Math.round((state.noiseOverlayOpacity !== undefined ? state.noiseOverlayOpacity : 0.80) * 100);
      noiseOverlaySlider.value = nVal;
      noiseOverlayDisplay.textContent = `${nVal}%`;
      noiseOverlaySlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.noiseOverlayOpacity = val / 100;
        noiseOverlayDisplay.textContent = `${val}%`;
        const nEl = document.getElementById('noiseOverlay');
        if (nEl) nEl.style.opacity = state.noiseOverlayOpacity;
        saveSettings();
      });
    }

    const firefliesToggle = document.getElementById('firefliesToggle');
    if (firefliesToggle) {
      firefliesToggle.checked = state.enableFireflies;
      firefliesToggle.addEventListener('change', (e) => {
        state.enableFireflies = e.target.checked;
        saveSettings();
      });
    }

    const fireflyCountSlider = document.getElementById('fireflyCountSlider');
    const fireflyCountDisplay = document.getElementById('fireflyCountDisplay');
    if (fireflyCountSlider && fireflyCountDisplay) {
      fireflyCountSlider.value = state.fireflyCount || 22;
      fireflyCountDisplay.textContent = `${state.fireflyCount || 22}`;
      fireflyCountSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.fireflyCount = val;
        fireflyCountDisplay.textContent = `${val}`;
        saveSettings();
      });
    }

    const curvatureSlider = document.getElementById('curvatureSlider');
    const curvatureDisplay = document.getElementById('curvatureDisplay');
    if (curvatureSlider && curvatureDisplay) {
      const curVal = Math.round(state.curvature * 100);
      curvatureSlider.value = curVal;
      curvatureDisplay.textContent = `${curVal}%`;
      curvatureSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.curvature = val / 100;
        curvatureDisplay.textContent = `${val}%`;
        saveSettings();
      });
    }

    const lensZoomSlider = document.getElementById('lensZoomSlider');
    const lensZoomDisplay = document.getElementById('lensZoomDisplay');
    if (lensZoomSlider && lensZoomDisplay) {
      const zVal = Math.round((state.lensZoom || 0) * 100);
      lensZoomSlider.value = zVal;
      lensZoomDisplay.textContent = `${zVal}%`;
      lensZoomSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.lensZoom = val / 100;
        lensZoomDisplay.textContent = `${val}%`;
        saveSettings();
      });
    }

    const regionToggle = document.getElementById('regionFillToggle');
    if (regionToggle) {
      regionToggle.checked = state.enableRegionFill;
      regionToggle.addEventListener('change', (e) => {
        state.enableRegionFill = e.target.checked;
        saveSettings();
      });
    }

    const persistSlider = document.getElementById('persistSlider');
    const persistDisplay = document.getElementById('persistDisplay');
    if (persistSlider && persistDisplay) {
      persistSlider.value = state.trailPersistence;
      persistDisplay.textContent = `${state.trailPersistence}s`;
      persistSlider.addEventListener('input', (e) => {
        state.trailPersistence = parseInt(e.target.value, 10);
        persistDisplay.textContent = `${state.trailPersistence}s`;
        saveSettings();
      });
    }

    const flowerGlowToggle = document.getElementById('flowerGlowToggle');
    if (flowerGlowToggle) {
      flowerGlowToggle.checked = state.enableFlowerGlow;
      flowerGlowToggle.addEventListener('change', (e) => {
        state.enableFlowerGlow = e.target.checked;
        saveSettings();
      });
    }

    const glowSlider = document.getElementById('glowSlider');
    const glowDisplay = document.getElementById('glowDisplay');
    if (glowSlider && glowDisplay) {
      glowSlider.max = 250;
      const gVal = Math.round(state.flowerGlowIntensity * 100);
      glowSlider.value = gVal;
      glowDisplay.textContent = `${gVal}%`;
      glowSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.flowerGlowIntensity = val / 100;
        glowDisplay.textContent = `${val}%`;
        saveSettings();
      });
    }

    const glowNoiseSlider = document.getElementById('glowNoiseSlider');
    const glowNoiseDisplay = document.getElementById('glowNoiseDisplay');
    if (glowNoiseSlider && glowNoiseDisplay) {
      glowNoiseSlider.max = 200;
      const gnVal = Math.round((state.glowNoiseIntensity !== undefined ? state.glowNoiseIntensity : 0.75) * 100);
      glowNoiseSlider.value = gnVal;
      glowNoiseDisplay.textContent = `${gnVal}%`;
      glowNoiseSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.glowNoiseIntensity = val / 100;
        glowNoiseDisplay.textContent = `${val}%`;
        updateGlassNoiseCSS();
        saveSettings();
      });
    }

    const noiseScaleSlider = document.getElementById('noiseScaleSlider');
    const noiseScaleDisplay = document.getElementById('noiseScaleDisplay');
    if (noiseScaleSlider && noiseScaleDisplay) {
      noiseScaleSlider.min = -200;
      noiseScaleSlider.max = 300;
      noiseScaleSlider.step = 5;
      const nsVal = Math.round((state.noiseScale !== undefined ? state.noiseScale : 1.0) * 100);
      noiseScaleSlider.value = nsVal;
      noiseScaleDisplay.textContent = `${nsVal}%`;
      noiseScaleSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.noiseScale = val / 100;
        noiseScaleDisplay.textContent = `${val}%`;
        initFrostedGlassNoiseTexture();
        saveSettings();
      });
    }

    const noiseRoughnessSlider = document.getElementById('noiseRoughnessSlider');
    const noiseRoughnessDisplay = document.getElementById('noiseRoughnessDisplay');
    if (noiseRoughnessSlider && noiseRoughnessDisplay) {
      noiseRoughnessSlider.min = 10;
      noiseRoughnessSlider.max = 250;
      noiseRoughnessSlider.step = 5;
      const nrVal = Math.round((state.noiseRoughness !== undefined ? state.noiseRoughness : 1.0) * 100);
      noiseRoughnessSlider.value = nrVal;
      noiseRoughnessDisplay.textContent = `${nrVal}%`;
      noiseRoughnessSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.noiseRoughness = val / 100;
        noiseRoughnessDisplay.textContent = `${val}%`;
        initFrostedGlassNoiseTexture();
        updateGlassNoiseCSS();
        saveSettings();
      });
    }

    const noiseDetailSlider = document.getElementById('noiseDetailSlider');
    const noiseDetailDisplay = document.getElementById('noiseDetailDisplay');
    if (noiseDetailSlider && noiseDetailDisplay) {
      noiseDetailSlider.min = 1;
      noiseDetailSlider.max = 5;
      noiseDetailSlider.step = 1;
      const ndVal = state.noiseDetail !== undefined ? state.noiseDetail : 3;
      noiseDetailSlider.value = ndVal;
      noiseDetailDisplay.textContent = `${ndVal} Octaves`;
      noiseDetailSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.noiseDetail = val;
        noiseDetailDisplay.textContent = `${val} Octaves`;
        initFrostedGlassNoiseTexture();
        saveSettings();
      });
    }

    const noiseDistortionSlider = document.getElementById('noiseDistortionSlider');
    const noiseDistortionDisplay = document.getElementById('noiseDistortionDisplay');
    if (noiseDistortionSlider && noiseDistortionDisplay) {
      noiseDistortionSlider.min = 0;
      noiseDistortionSlider.max = 200;
      noiseDistortionSlider.step = 5;
      const nwVal = Math.round((state.noiseDistortion !== undefined ? state.noiseDistortion : 0.70) * 100);
      noiseDistortionSlider.value = nwVal;
      noiseDistortionDisplay.textContent = `${nwVal}%`;
      noiseDistortionSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.noiseDistortion = val / 100;
        noiseDistortionDisplay.textContent = `${val}%`;
        initFrostedGlassNoiseTexture();
        saveSettings();
      });
    }

    const noiseAspectSlider = document.getElementById('noiseAspectSlider');
    const noiseAspectDisplay = document.getElementById('noiseAspectDisplay');
    if (noiseAspectSlider && noiseAspectDisplay) {
      noiseAspectSlider.min = -100;
      noiseAspectSlider.max = 100;
      noiseAspectSlider.step = 5;
      const naVal = Math.round((state.noiseAspect !== undefined ? state.noiseAspect : 0.0) * 100);
      noiseAspectSlider.value = naVal;
      noiseAspectDisplay.textContent = (naVal === 0 ? 'Uniform' : (naVal < 0 ? `${-naVal}% Fluted` : `${naVal}% Brushed`));
      noiseAspectSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.noiseAspect = val / 100;
        noiseAspectDisplay.textContent = (val === 0 ? 'Uniform' : (val < 0 ? `${-val}% Fluted` : `${val}% Brushed`));
        initFrostedGlassNoiseTexture();
        saveSettings();
      });
    }

    const noiseSpeedSlider = document.getElementById('noiseSpeedSlider');
    const noiseSpeedDisplay = document.getElementById('noiseSpeedDisplay');
    if (noiseSpeedSlider && noiseSpeedDisplay) {
      noiseSpeedSlider.min = 0;
      noiseSpeedSlider.max = 200;
      noiseSpeedSlider.step = 5;
      const nspVal = Math.round((state.noiseSpeed !== undefined ? state.noiseSpeed : 0.40) * 100);
      noiseSpeedSlider.value = nspVal;
      noiseSpeedDisplay.textContent = (nspVal === 0 ? 'Frozen' : `${nspVal}%`);
      noiseSpeedSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.noiseSpeed = val / 100;
        noiseSpeedDisplay.textContent = (val === 0 ? 'Frozen' : `${val}%`);
        saveSettings();
      });
    }

    const spectrumToggle = document.getElementById('spectrumToggle');
    if (spectrumToggle) {
      spectrumToggle.checked = state.enableSpectrum;
      spectrumToggle.addEventListener('change', (e) => {
        state.enableSpectrum = e.target.checked;
        saveSettings();
      });
    }

    const spectrumHeightSlider = document.getElementById('spectrumHeightSlider');
    const spectrumHeightDisplay = document.getElementById('spectrumHeightDisplay');
    if (spectrumHeightSlider && spectrumHeightDisplay) {
      spectrumHeightSlider.value = state.spectrumHeight || 240;
      spectrumHeightDisplay.textContent = `${state.spectrumHeight || 240}px`;
      spectrumHeightSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        state.spectrumHeight = val;
        spectrumHeightDisplay.textContent = `${val}px`;
        saveSettings();
      });
    }

    const clearBtn = document.getElementById('clearGardenBtn');
    if (clearBtn) clearBtn.addEventListener('click', clearAll);

    const fullBtn = document.getElementById('fullscreenBtn');
    if (fullBtn) {
      fullBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
        else if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
      });
    }

    // ------------------------------------------------------------------------
    // WIDGET 1: SLENDER GOTHIC CLOCK (TOP RIGHT)
    // ------------------------------------------------------------------------
    const clockWidget = document.getElementById('gothicClockWidget');
    const clockToggle = document.getElementById('gothicClockToggle');

    if (clockToggle) {
      clockToggle.checked = state.enableGothicClock;
      clockToggle.addEventListener('change', (e) => {
        state.enableGothicClock = e.target.checked;
        applyWidgetVisibility();
        saveSettings();
      });
    }

    document.querySelectorAll('.clock-font-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        setClockFontPreset(btn.dataset.clockFont, true);
      });
    });

    function setupDraggableWidget(widget, leftKey, topKey, onReset) {
      if (!widget) return;
      let isDragging = false;
      let startX = 0, startY = 0;
      let initialLeft = 0, initialTop = 0;

      widget.addEventListener('pointerdown', (e) => {
        if (!state.allowWidgetDragging) return; // ONLY ALLOW DRAGGING WHEN EXPLICITLY ENABLED IN SETTINGS!
        if (e.button !== 0) return;
        isDragging = true;
        const rect = widget.getBoundingClientRect();
        startX = e.clientX;
        startY = e.clientY;
        const curShiftX = parallax.currentX * 14;
        const curShiftY = parallax.currentY * 9;
        initialLeft = rect.left - curShiftX;
        initialTop = rect.top - curShiftY;
        widget.setPointerCapture(e.pointerId);
        e.preventDefault();
      });

      widget.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const newLeft = Math.max(10, Math.min(window.innerWidth - widget.offsetWidth - 10, initialLeft + dx));
        const newTop = Math.max(10, Math.min(window.innerHeight - widget.offsetHeight - 10, initialTop + dy));

        widget.style.left = `${newLeft}px`;
        widget.style.top = `${newTop}px`;
        widget.style.right = 'auto';
        widget.style.bottom = 'auto';
        widget.style.transform = 'none';

        state[leftKey] = Math.round(newLeft);
        state[topKey] = Math.round(newTop);
      });

      const stopDrag = (e) => {
        if (isDragging) {
          isDragging = false;
          try { widget.releasePointerCapture(e.pointerId); } catch (_) {}
          invalidateWidgetRectCache();
          saveSettings();
        }
      };

      widget.addEventListener('pointerup', stopDrag);
      widget.addEventListener('pointercancel', stopDrag);

      widget.addEventListener('dblclick', () => {
        if (!state.allowWidgetDragging) return;
        state[leftKey] = null;
        state[topKey] = null;
        if (onReset) onReset();
        saveSettings();
      });
    }

    setupDraggableWidget(clockWidget, 'clockLeft', 'clockTop', () => {
      clockWidget.style.left = '';
      clockWidget.style.top = '';
      clockWidget.style.right = '';
    });

    // ------------------------------------------------------------------------
    // WIDGET 2: SYMMETRICAL SPECTRUM & MEDIA (BOTTOM)
    // ------------------------------------------------------------------------
    const hugeSpectrum = document.getElementById('hugeSpectrumWidget');
    const hugeSpectrumToggle = document.getElementById('hugeSpectrumToggle');

    if (hugeSpectrumToggle) {
      hugeSpectrumToggle.checked = state.enableHugeSpectrum;
      hugeSpectrumToggle.addEventListener('change', (e) => {
        state.enableHugeSpectrum = e.target.checked;
        applyWidgetVisibility();
        saveSettings();
      });
    }

    setupDraggableWidget(hugeSpectrum, 'spectrumLeft', 'spectrumTop', () => {
      hugeSpectrum.style.left = '0';
      hugeSpectrum.style.top = 'auto';
      hugeSpectrum.style.bottom = '8px';
      hugeSpectrum.style.width = '100vw';
      hugeSpectrum.style.transform = 'none';
    });

    // ------------------------------------------------------------------------
    // WIDGET 3: ASCII GOTHIC CALENDAR (TOP LEFT)
    // ------------------------------------------------------------------------
    const calWidget = document.getElementById('gothicCalendarWidget');
    const calToggle = document.getElementById('calendarToggle');

    if (calToggle) {
      calToggle.checked = state.enableCalendar;
      calToggle.addEventListener('change', (e) => {
        state.enableCalendar = e.target.checked;
        applyWidgetVisibility();
        saveSettings();
      });
    }

    setupDraggableWidget(calWidget, 'calendarLeft', 'calendarTop', () => {
      calWidget.style.left = '';
      calWidget.style.top = '';
    });

    // ------------------------------------------------------------------------
    // WIDGETS 4 & 5: ASCII STATUS WIDGETS (WIFI & BLUETOOTH)
    // ------------------------------------------------------------------------
    const wifiWidget = document.getElementById('wifiWidget');
    const wifiToggle = document.getElementById('wifiWidgetToggle');
    if (wifiToggle) {
      wifiToggle.checked = state.enableWifiWidget;
      wifiToggle.addEventListener('change', (e) => {
        state.enableWifiWidget = e.target.checked;
        applyWidgetVisibility();
        saveSettings();
      });
    }

    setupDraggableWidget(wifiWidget, 'wifiLeft', 'wifiTop', () => {
      wifiWidget.style.left = '';
      wifiWidget.style.top = '';
      wifiWidget.style.right = '';
    });

    const btWidget = document.getElementById('bluetoothWidget');
    const btToggle = document.getElementById('bluetoothWidgetToggle');
    if (btToggle) {
      btToggle.checked = state.enableBluetoothWidget;
      btToggle.addEventListener('change', (e) => {
        state.enableBluetoothWidget = e.target.checked;
        applyWidgetVisibility();
        saveSettings();
      });
    }

    setupDraggableWidget(btWidget, 'btLeft', 'btTop', () => {
      btWidget.style.left = '';
      btWidget.style.top = '';
      btWidget.style.right = '';
    });

    const battWidget = document.getElementById('batteryWidget');
    const battToggle = document.getElementById('batteryWidgetToggle');
    if (battToggle) {
      battToggle.checked = state.enableBatteryWidget !== false;
      battToggle.addEventListener('change', (e) => {
        state.enableBatteryWidget = e.target.checked;
        applyWidgetVisibility();
        saveSettings();
      });
    }

    setupDraggableWidget(battWidget, 'batteryLeft', 'batteryTop', () => {
      battWidget.style.left = '';
      battWidget.style.top = '';
      battWidget.style.right = '';
    });

    const storageWidget = document.getElementById('storageWidget');
    const storageToggle = document.getElementById('storageWidgetToggle');
    if (storageToggle) {
      storageToggle.checked = state.enableStorageWidget !== false;
      storageToggle.addEventListener('change', (e) => {
        state.enableStorageWidget = e.target.checked;
        applyWidgetVisibility();
        saveSettings();
      });
    }

    setupDraggableWidget(storageWidget, 'storageLeft', 'storageTop', () => {
      storageWidget.style.left = '';
      storageWidget.style.top = '';
      storageWidget.style.right = '';
    });

    const perfWidget = document.getElementById('perfWidget');
    const perfToggle = document.getElementById('perfWidgetToggle');
    if (perfToggle) {
      perfToggle.checked = state.enablePerfWidget !== false;
      perfToggle.addEventListener('change', (e) => {
        state.enablePerfWidget = e.target.checked;
        applyWidgetVisibility();
        renderSystemStatusWidgets();
        saveSettings();
      });
    }

    setupDraggableWidget(perfWidget, 'perfLeft', 'perfTop', () => {
      perfWidget.style.left = '';
      perfWidget.style.top = '';
      perfWidget.style.right = '';
    });

    // Allow Widget Dragging Setting Toggle (ALWAYS LOCKED BY DEFAULT UPON STARTUP / REBOOT)
    state.allowWidgetDragging = false;
    applyWidgetDragState();
    const dragToggle = document.getElementById('allowWidgetDraggingToggle');
    if (dragToggle) {
      dragToggle.checked = false;
      dragToggle.addEventListener('change', (e) => {
        state.allowWidgetDragging = e.target.checked;
        applyWidgetDragState();
      });
    }

    const widgetBgToggle = document.getElementById('widgetBackgroundsToggle');
    if (widgetBgToggle) {
      widgetBgToggle.checked = state.enableWidgetBackgrounds !== false;
      widgetBgToggle.addEventListener('change', (e) => {
        state.enableWidgetBackgrounds = e.target.checked;
        saveSettings();
      });
    }

    // Initial demo blooms
    setTimeout(() => {
      const cx = state.width * 0.5;
      const cy = state.height * 0.48;

      // Extra Huge Emperor Bloom at center
      spawnFlower(cx, cy, true);

      // 2 crossing leafy vines that intersect
      const v1 = new HighResVine();
      v1.addSegment(cx - 70, cy - 40, cx + 70, cy + 40);
      vines.push(v1);

      const v2 = new HighResVine();
      v2.addSegment(cx - 70, cy + 40, cx + 70, cy - 40);
      vines.push(v2);
    }, 300);
  }

  function init() {
    loadSettings();
    handleResize();
    initFrostedGlassNoiseTexture();
    initWebGL();
    applyTheme(state.themeKey || 'sakura', false);
    applyWidgetVisibility();
    setClockFontPreset(state.clockFontPreset || 'banner', false);
    renderSystemStatusWidgets();
    setupEvents();
    syncHudControlsFromState();
    toggleHud(false, false);
    applyWidgetDragState();
    requestAnimationFrame(animate);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
