import math
import random
from PIL import Image, ImageDraw, ImageFont

def create_thumbnail(output_path="thumbnail.png"):
    width, height = 800, 450
    img = Image.new("RGB", (width, height), color=(4, 5, 8))
    draw = ImageDraw.Draw(img)

    try:
        font_micro = ImageFont.truetype("C:\\Windows\\Fonts\\consola.ttf", 9)
        font_small = ImageFont.truetype("C:\\Windows\\Fonts\\consola.ttf", 10)
        font_title = ImageFont.truetype("C:\\Windows\\Fonts\\consolab.ttf", 17)
    except Exception:
        font_micro = ImageFont.load_default()
        font_small = font_micro
        font_title = font_micro

    # Helper for color blending
    def blend_rgb(c1, c2, t):
        t = max(0.0, min(1.0, t))
        return (
            int(c1[0] + (c2[0] - c1[0]) * t),
            int(c1[1] + (c2[1] - c1[1]) * t),
            int(c1[2] + (c2[2] - c1[2]) * t),
        )

    # Draw Botanical Blossom with Multi-Tone Intra-Flower Variegation
    def draw_procedural_flower(cx, cy, max_r=130, is_extra_huge=True, species=0, colors=None):
        if colors is None:
            colors = {
                "core": (185, 28, 28),
                "stamen": (245, 158, 11),
                "pollen": (254, 240, 138),
                "throat": (219, 39, 119),
                "mid": (244, 114, 182),
                "inner": (252, 231, 243),
                "outer": (236, 72, 153),
                "halo": (255, 241, 242),
                "margin": (190, 24, 93),
                "leaf_spine": (20, 83, 45),
                "leaf_blade": (34, 197, 94),
                "leaf_edge": (134, 239, 172),
                "leaf_tip": (236, 252, 203)
            }

        core_r = max_r * 0.14

        # 1. Distinct Multi-Tone Leaves Sprouting Between Petals
        num_leaves = 6 if is_extra_huge else 3
        base_rot = 0.4
        for l in range(num_leaves):
            la = base_rot + (l / num_leaves) * math.pi * 2 + 0.3
            leaf_len = max_r * 1.15
            blade_w = max_r * 0.26
            steps = 12
            for s in range(steps):
                u = s / (steps - 1)
                lr = core_r * 0.7 + u * (leaf_len - core_r * 0.7)
                lang = la + (0.15 if l % 2 == 0 else -0.15) * (u ** 1.3)
                sx = cx + math.cos(lang) * lr
                sy = cy + math.sin(lang) * lr * 0.88
                
                # Leaf spine gradient
                spine_col = blend_rgb(colors["leaf_spine"], colors["leaf_blade"], u * 0.35)
                draw.text((sx - 3, sy - 4), "│", font=font_micro, fill=spine_col)

                cur_bw = blade_w * (math.sin(u * math.pi) ** 0.8)
                perp = lang + math.pi / 2
                w_steps = max(0, int(cur_bw / 4.8))
                for w in range(1, w_steps + 1):
                    dist = (w / w_steps) * cur_bw
                    is_edge = (w == w_steps)
                    for side in [-1, 1]:
                        bx = sx + math.cos(perp) * dist * side
                        by = sy + math.sin(perp) * dist * side * 0.88
                        ch = "🌿" if is_edge else "·"
                        c = colors["leaf_edge"] if is_edge else blend_rgb(colors["leaf_blade"], colors["leaf_edge"], (w / w_steps) * 0.4)
                        draw.text((bx - 3, by - 4), ch, font=font_micro, fill=c)

                if s == steps - 1:
                    tx = sx + math.cos(lang) * 5
                    ty = sy + math.sin(lang) * 5 * 0.88
                    draw.text((tx - 3, ty - 4), "▲", font=font_micro, fill=colors["leaf_tip"])

        # 2. Receptacle Core & Radiating Stamen
        draw.text((cx - 4, cy - 5), "✺", font=font_micro, fill=colors["core"])
        for i in range(8):
            a = (i / 8) * math.pi * 2
            stamen_c = colors["pollen"] if i % 2 == 0 else colors["stamen"]
            draw.text((cx + math.cos(a) * 8 - 4, cy + math.sin(a) * 7 - 5), "✦", font=font_micro, fill=stamen_c)

        # 3. Procedural Petals with Longitudinal Gradients & Picotee Margin Edging
        num_petals = 6 if is_extra_huge else (5 if species == 0 else 8)
        petals_tiers = [
            {"count": num_petals, "len": max_r * 0.65, "rot": base_rot + math.pi / num_petals, "is_inner": True},
            {"count": num_petals, "len": max_r, "rot": base_rot, "is_inner": False}
        ] if is_extra_huge else [
            {"count": num_petals, "len": max_r, "rot": base_rot, "is_inner": False}
        ]

        for tier in petals_tiers:
            p_cnt = tier["count"]
            p_len = tier["len"]
            p_rot = tier["rot"]
            is_inner = tier["is_inner"]
            sec_half = (math.pi / p_cnt) * 0.52 # Leaves 48% negative space!

            for p in range(p_cnt):
                p_axis = p_rot + (p / p_cnt) * math.pi * 2
                steps = 11
                for s in range(steps):
                    u = s / (steps - 1)
                    cur_r = core_r * 0.85 + u * (p_len - core_r * 0.85)
                    half_w = sec_half * (math.sin(u * math.pi) ** 0.75)

                    # Longitudinal Petal Shading: Throat -> Mid -> Inner/Outer -> Apex Halo
                    if u < 0.25:
                        petal_base = blend_rgb(colors["throat"], colors["mid"], u / 0.25)
                    elif u < 0.75:
                        body_target = colors["inner"] if is_inner else colors["outer"]
                        petal_base = blend_rgb(colors["mid"], body_target, (u - 0.25) / 0.50)
                    else:
                        body_start = colors["inner"] if is_inner else colors["outer"]
                        petal_base = blend_rgb(body_start, colors["halo"], (u - 0.75) / 0.25)

                    # Petal alternation: subtle depth shift between odd/even petals
                    if p % 2 == 0:
                        petal_base = (min(255, petal_base[0] + 8), petal_base[1], max(0, petal_base[2] - 6))

                    px = cx + math.cos(p_axis) * cur_r
                    py = cy + math.sin(p_axis) * cur_r * 0.88
                    draw.text((px - 3, py - 4), "│" if u > 0.3 else "✦", font=font_micro, fill=petal_base)

                    arc_w = cur_r * half_w
                    w_steps = max(0, int(arc_w / 4.5))
                    for w in range(1, w_steps + 1):
                        ang_off = (w / w_steps) * half_w
                        is_edge = (w == w_steps)
                        for side in [-1, 1]:
                            bx = cx + math.cos(p_axis + ang_off * side) * cur_r
                            by = cy + math.sin(p_axis + ang_off * side) * cur_r * 0.88
                            ch = (")" if side > 0 else "(") if is_edge else "✿"
                            col = blend_rgb(petal_base, colors["margin"], 0.75) if is_edge else petal_base
                            draw.text((bx - 3, by - 4), ch, font=font_micro, fill=col)

                    if s == steps - 1:
                        tx = cx + math.cos(p_axis) * (cur_r + 4)
                        ty = cy + math.sin(p_axis) * (cur_r + 4) * 0.88
                        draw.text((tx - 3, ty - 4), "▲", font=font_micro, fill=colors["halo"])

    # Luminous Flower Underglow Layer
    glow_layer = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow_layer)
    def draw_underglow(cx, cy, max_r, col_rgb, max_alpha=75):
        for r_step in range(int(max_r * 1.1), 0, -2):
            frac = r_step / (max_r * 1.1)
            alpha = int(max_alpha * ((1.0 - frac) ** 1.6))
            glow_draw.ellipse(
                [cx - r_step, cy - int(r_step * 0.85), cx + r_step, cy + int(r_step * 0.85)],
                fill=(col_rgb[0], col_rgb[1], col_rgb[2], alpha)
            )

    draw_underglow(400, 230, 140, (236, 72, 153), max_alpha=95)
    draw_underglow(190, 150, 75, (244, 63, 94), max_alpha=70)
    draw_underglow(610, 160, 80, (217, 70, 239), max_alpha=70)

    img = Image.alpha_composite(img.convert("RGBA"), glow_layer).convert("RGB")
    draw = ImageDraw.Draw(img)

    # High-resolution dense leafy vines
    stem_palette = [
        (15, 36, 18), (27, 67, 50), (45, 106, 79), (64, 145, 108),
        (82, 183, 136), (116, 198, 157), (149, 213, 178)
    ]
    leaf_palette = [(74, 222, 128), (134, 239, 172), (236, 252, 203)]

    # Draw Vine Trails with fine 8.5px stepping
    for s in range(70):
        t = s / 69
        x = 90 + t * 620
        y = 380 - t * 300
        col = stem_palette[min(len(stem_palette)-1, s // 10)]
        draw.text((x, y), "╱", font=font_micro, fill=col)
        if s % 2 == 0:
            lx = x + (9 if s % 4 == 0 else -9)
            ly = y - 6
            lcol = leaf_palette[s % len(leaf_palette)]
            draw.text((lx, ly), "🌿" if s > 25 else "ꕤ", font=font_micro, fill=lcol)

    for s in range(70):
        t = s / 69
        x = 90 + t * 620
        y = 80 + t * 300
        col = stem_palette[min(len(stem_palette)-1, s // 10)]
        draw.text((x, y), "╲", font=font_micro, fill=col)
        if s % 2 == 1:
            lx = x + (9 if s % 4 == 1 else -9)
            ly = y + 6
            lcol = leaf_palette[(s+1) % len(leaf_palette)]
            draw.text((lx, ly), "🍃" if s > 25 else "·", font=font_micro, fill=lcol)

    # 1. Coral Dawn Crossing Bloom on Left
    coral_colors = {
        "core": (154, 52, 18), "stamen": (250, 204, 21), "pollen": (254, 249, 195), "throat": (234, 88, 12),
        "mid": (251, 113, 133), "inner": (254, 215, 170), "outer": (244, 63, 94), "halo": (255, 237, 213), "margin": (225, 29, 72),
        "leaf_spine": (20, 83, 45), "leaf_blade": (74, 222, 128), "leaf_edge": (186, 242, 100), "leaf_tip": (236, 252, 203)
    }
    draw_procedural_flower(190, 150, max_r=65, is_extra_huge=False, colors=coral_colors)

    # 2. Wisteria Lavender Crossing Bloom on Right
    wisteria_colors = {
        "core": (88, 28, 135), "stamen": (253, 224, 71), "pollen": (254, 240, 138), "throat": (126, 34, 206),
        "mid": (192, 132, 252), "inner": (243, 232, 255), "outer": (168, 85, 247), "halo": (250, 245, 255), "margin": (107, 33, 168),
        "leaf_spine": (15, 36, 18), "leaf_blade": (34, 197, 94), "leaf_edge": (134, 239, 172), "leaf_tip": (217, 249, 157)
    }
    draw_procedural_flower(610, 160, max_r=70, is_extra_huge=False, colors=wisteria_colors)

    # 3. EXTRA HUGE Imperial Sakura Mandala at Center
    sakura_colors = {
        "core": (185, 28, 28), "stamen": (245, 158, 11), "pollen": (254, 240, 138), "throat": (219, 39, 119),
        "mid": (244, 114, 182), "inner": (252, 231, 243), "outer": (236, 72, 153), "halo": (255, 241, 242), "margin": (190, 24, 93),
        "leaf_spine": (20, 83, 45), "leaf_blade": (34, 197, 94), "leaf_edge": (134, 239, 172), "leaf_tip": (236, 252, 203)
    }
    draw_procedural_flower(400, 230, max_r=130, is_extra_huge=True, colors=sakura_colors)

    # CRT Scanlines
    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    ov_draw = ImageDraw.Draw(overlay)
    for y in range(0, height, 4):
        ov_draw.line([(0, y), (width, y)], fill=(0, 0, 0, 22), width=2)
    img = Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB")
    draw = ImageDraw.Draw(img)

    # Title Card Badge
    badge_x, badge_y = 24, 24
    badge_w, badge_h = 370, 68
    draw.rectangle([badge_x, badge_y, badge_x + badge_w, badge_y + badge_h], fill=(13, 16, 24), outline=(236, 72, 153), width=1)
    draw.text((badge_x + 14, badge_y + 12), "❀ MULTI-TONE PROCEDURAL BLOOMS", font=font_title, fill=(255, 241, 242))
    draw.text((badge_x + 14, badge_y + 38), "Intra-Flower Variegation • Color Diversity • 16 FPS", font=font_small, fill=(148, 163, 184))

    img.save(output_path, "PNG")
    print(f"Generated {output_path} successfully ({width}x{height})")

if __name__ == "__main__":
    create_thumbnail()
