"""Cover options from the user's existing cutout photos. Facial pixels and expressions stay intact."""
from pathlib import Path
import json
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
V2 = '--v2' in sys.argv
HERE = Path(__file__).resolve().parent / 'v2' if V2 else Path(__file__).resolve().parent
OUT = HERE / 'covers'
OUT.mkdir(parents=True, exist_ok=True)
FONT = ROOT / 'studio/fonts/BarlowCondensed-ExtraBold.ttf'
SMALL = ROOT / 'studio/fonts/Inter-SemiBold.ttf'
PHOTOS = ROOT / 'reels/fable-5-2-thumbs/assets'
PAPER = (245, 239, 230)
INK = (25, 22, 20)
ACCENT = (242, 84, 45)


def font(size, small=False):
    return ImageFont.truetype(str(SMALL if small else FONT), size)


def fit_font(draw, label, size, width):
    while draw.textlength(label, font=font(size)) > width:
        size -= 1
    return font(size)


def sticker(canvas, photo, center, top, height):
    source = Image.open(photo).convert('RGBA')
    ratio = height / source.height
    source = source.resize((round(source.width * ratio), height), Image.Resampling.LANCZOS)
    alpha = source.getchannel('A')
    outline = alpha.filter(ImageFilter.MaxFilter(21))
    shadow = Image.new('RGBA', source.size, (*INK, 0))
    shadow.putalpha(outline.point(lambda a: round(a * .6)))
    paper = Image.new('RGBA', source.size, (255, 253, 249, 255))
    paper.putalpha(outline)
    x = round(center - source.width / 2)
    canvas.alpha_composite(shadow, (x + 10, top + 12))
    canvas.alpha_composite(paper, (x, top))
    canvas.alpha_composite(source, (x, top))


def receipt(draw, x, y, angle, label):
    tile = Image.new('RGBA', (270, 155), (0, 0, 0, 0))
    td = ImageDraw.Draw(tile)
    td.rounded_rectangle((8, 8, 258, 142), 9, fill=(255, 253, 249), outline=INK, width=3)
    td.text((29, 29), 'PAYMENT SENT', font=font(19, True), fill=INK)
    td.text((29, 67), label, font=font(44), fill=ACCENT)
    td.line((29, 123, 224, 123), fill=INK, width=2)
    tile = tile.rotate(angle, Image.Resampling.BICUBIC, expand=True)
    return tile, (x, y)


def make(part, option, lines, accent_line, photo, strap):
    noise = np.random.default_rng(479 + part + option).normal(0, .8, (1920, 1080, 1))
    arr = np.clip(np.array(PAPER)[None, None, :] + noise, 0, 255).astype('uint8')
    canvas = Image.fromarray(arr).convert('RGBA')
    draw = ImageDraw.Draw(canvas)
    draw.text((90, 140), 'AI BUILD ROOM', fill=INK, font=font(33, True))
    draw.text((990, 140), 'KHARCH / 0' + str(part), fill=INK, font=font(30), anchor='ra')
    draw.line((90, 196, 990, 196), fill=INK, width=3)
    draw.rounded_rectangle((90, 285, 355, 345), 4, fill=ACCENT)
    draw.text((112, 291), 'PART ' + str(part) + (' OF 3' if V2 else ' OF 2'), font=font(40), fill='white')
    y = 405
    for index, label in enumerate(lines):
        ff = fit_font(draw, label, 145, 900)
        color = ACCENT if index == accent_line else INK
        draw.text((90, y), label, font=ff, fill=color)
        bounds = draw.textbbox((90, y), label, font=ff)
        if index == accent_line:
            draw.line((90, bounds[3]+14, min(989,bounds[2]), bounds[3]+14), fill=INK, width=9)
        y += 155
    face_top = max(850, y + 30)
    face_height = min(790, 1640 - face_top)
    sticker(canvas, PHOTOS / photo, 571, face_top, face_height)
    tile, point = receipt(draw, 96, face_top + 95, -12, 'ANOTHER ONE?')
    canvas.alpha_composite(tile, point)
    tile, point = receipt(draw, 733, face_top + 23, 11, 'WHERE TO?')
    canvas.alpha_composite(tile, point)
    draw = ImageDraw.Draw(canvas)
    draw.rectangle((90, 1558, 990, 1640), fill=INK)
    draw.text((540, 1571), strap, font=font(41), fill=PAPER, anchor='ma')
    draw.line((90, 1740, 990, 1740), fill=INK, width=3)
    draw.text((90, 1780), '@aibuildroom', font=font(29, True), fill=INK)
    file = OUT / f'part-{part}-cover-{option}.png'
    canvas.convert('RGB').save(file)
    return {'part':part, 'option':option, 'file':str(file), 'headline': ' / '.join(lines)}


options = [
    (1,1,['WHERE DID MY','MONEY GO?'],1,'me_sad_cut.png','THE SPENDING PROBLEM'),
    (1,2,['SMALL PAYMENTS.','BIG MYSTERY.'],1,'me_sad_cut.png','DO YOU LOSE TRACK TOO?'),
    (1,3,['I PAID FOR WHAT?','AND WHEN?'],0,'me_cut.png','PART 1 / THE EVERYDAY PROBLEM'),
    (2,1,['I BUILT A FIX.','HERE’S HOW.'],1,'me_cut.png','PART 2 / INSIDE THE BUILD'),
    (2,2,['THAT MONEY','MYSTERY?'],1,'me_sad_cut.png','LET’S OPEN THE BACK OF THE APP'),
    (2,3,['ONE DAILY','FRUSTRATION.'],1,'me_cut.png','HOW IT TURNED INTO AN APP'),
]
manifest = [make(*item) for item in options]
(HERE/'covers.json').write_text(json.dumps(manifest, indent=2), encoding='utf-8')
thumbs=[]
for item in manifest:
    im=Image.open(item['file'])
    im.thumbnail((270,480))
    thumbs.append(im)
sheet=Image.new('RGB',(810,960),PAPER)
for i,im in enumerate(thumbs):sheet.paste(im,((i%3)*270,(i//3)*480))
sheet.save(HERE/'cover-options.jpg')
print('Saved six 1080x1920 covers; headlines and faces stay within the center 3:4 crop.')
