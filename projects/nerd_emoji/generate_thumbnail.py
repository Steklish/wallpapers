import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

def create_thumbnail():
    width = 1280
    height = 720
    im = Image.new("RGBA", (width, height), (8, 9, 13, 255))
    draw = ImageDraw.Draw(im)

    center_x = width // 2
    center_y = int(height * 0.48)

    # 1. Subtle Radial Glow
    glow = Image.new("RGBA", (width, height), (0,0,0,0))
    gdraw = ImageDraw.Draw(glow)
    for r in range(450, 160, -15):
        alpha = int(26 * (1 - (r - 160) / 290))
        gdraw.ellipse([center_x - r * 1.2, center_y - r * 0.7, center_x + r * 1.2, center_y + r * 0.7], fill=(225, 29, 72, alpha))

    # Pedestal Shadow
    for r in range(260, 40, -10):
        s_alpha = int(75 * (1 - (r - 40) / 220))
        gdraw.ellipse([center_x - r, int(height * 0.76) - int(r * 0.22), center_x + r, int(height * 0.76) + int(r * 0.22)], fill=(0, 0, 0, s_alpha))

    im = Image.alpha_composite(im, glow)

    # 2. Big Watermark Background Stencil
    stencil_font = None
    try:
        font_path = r"d:\Duty\walpappers\projects\nerd_emoji\fonts\PermanentMarker.ttf"
        if os.path.exists(font_path):
            stencil_font = ImageFont.truetype(font_path, 96)
    except Exception:
        pass

    if stencil_font:
        watermark = Image.new("RGBA", (width, height), (0,0,0,0))
        wdraw = ImageDraw.Draw(watermark)
        wdraw.text((width // 2 - 440, height // 2 - 60), "SUPERIOR INTELLECT", fill=(255, 255, 255, 18), font=stencil_font)
        # Rotate watermark slightly
        watermark = watermark.rotate(-10, resample=Image.Resampling.BICUBIC)
        im = Image.alpha_composite(im, watermark)

    # 3. Hero 3D Nerd Face
    tex_path = r"d:\Duty\walpappers\projects\nerd_emoji\textures\emoji_texture.png"
    if os.path.exists(tex_path):
        tex = Image.open(tex_path).convert("RGBA")
        cx, cy = tex.size[0] // 2, tex.size[1] // 2
        crop_r = int(tex.size[0] * 0.44)
        face = tex.crop((cx - crop_r, cy - crop_r, cx + crop_r, cy + crop_r))
        face_size = 400
        face = face.resize((face_size, face_size), Image.Resampling.LANCZOS)

        mask = Image.new("L", (face_size, face_size), 0)
        mask_draw = ImageDraw.Draw(mask)
        mask_draw.ellipse([4, 4, face_size - 4, face_size - 4], fill=255)
        mask = mask.filter(ImageFilter.GaussianBlur(2))

        paste_x = center_x - face_size // 2
        paste_y = center_y - face_size // 2 - 20
        im.paste(face, (paste_x, paste_y), mask)

    # 4. Hit Spark on cheek
    spark_path = r"d:\Duty\walpappers\projects\nerd_emoji\textures\hit_spark_clean.png"
    if os.path.exists(spark_path):
        spark = Image.open(spark_path).convert("RGBA")
        spark = spark.resize((150, 150), Image.Resampling.LANCZOS)
        im.paste(spark, (center_x + 80, center_y - 40), spark)

    draw = ImageDraw.Draw(im)

    # 5. Fight Fonts
    try:
        font_fight = ImageFont.truetype(r"d:\Duty\walpappers\projects\nerd_emoji\fonts\Bangers.ttf", 48)
        font_heavy = ImageFont.truetype(r"d:\Duty\walpappers\projects\nerd_emoji\fonts\RussoOne.ttf", 32)
        font_small = ImageFont.truetype(r"d:\Duty\walpappers\projects\nerd_emoji\fonts\RussoOne.ttf", 14)
    except Exception:
        font_fight = ImageFont.load_default()
        font_heavy = font_fight
        font_small = font_fight

    # Match Clock Banner (Top-Left)
    draw.rectangle([48, 40, 290, 120], fill=(0, 0, 0, 240), outline=(255, 255, 255, 255), width=3)
    draw.rectangle([42, 46, 48, 126], fill=(225, 29, 72, 220))
    draw.text((64, 46), "ROUND 1 // MATCH TIME", fill=(250, 204, 21), font=font_small)
    draw.text((64, 68), "15:40:00", fill=(255, 255, 255), font=font_heavy)

    # Combo Banner (Top-Right)
    draw.rectangle([width - 310, 40, width - 48, 130], fill=(0, 0, 0, 240), outline=(0, 240, 255, 255), width=3)
    draw.text((width - 290, 46), "NERD RAGE!", fill=(255, 0, 127), font=font_small)
    draw.text((width - 290, 64), "35 HITS", fill=(255, 255, 255), font=font_fight)

    # HEET flame crown over combo
    heet_path = r"d:\Duty\walpappers\projects\nerd_emoji\textures\heet_icon_clean.png"
    if os.path.exists(heet_path):
        heet = Image.open(heet_path).convert("RGBA")
        heet = heet.resize((48, 48), Image.Resampling.LANCZOS)
        im.paste(heet, (width - 110, 14), heet)

    dest = r"d:\Duty\walpappers\projects\nerd_emoji\thumbnail.png"
    im.convert("RGB").save(dest, "PNG", quality=95)
    # Also sync to destination
    dest_lively = os.path.expandvars(r"%LOCALAPPDATA%\Lively Wallpaper\Library\wallpapers\nerd_emoji\thumbnail.png")
    if os.path.exists(os.path.dirname(dest_lively)):
        im.convert("RGB").save(dest_lively, "PNG", quality=95)
    print(f"Ultra fight thumbnail generated: {dest}")

if __name__ == "__main__":
    create_thumbnail()
