#!/usr/bin/env python3
"""Writes the light/ and dark/ page sets from one source, so both always match.
Run after editing any page below:  python3 build.py
Styles, scripts, sample data and photos live in assets/ and are shared by both sets."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))


def page(name, title, body, desc):
    for theme in ("light", "dark"):
        os.makedirs(f"{HERE}/{theme}", exist_ok=True)
        with open(f"{HERE}/{theme}/{name}.html", "w") as f:
            f.write(f'''<!DOCTYPE html>
<html lang="en" data-theme="{theme}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | Mkrad Entertainment</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+Display:ital,wght@0,400;1,400&family=Open+Sans:wght@400;600&display=swap">
<link rel="stylesheet" href="../assets/site.css">
</head>
<body data-page="{name}">
<a class="skip" href="#main">Skip to content</a>
<header id="top"></header>
<main id="main">
{body.strip()}
</main>
<footer id="foot"></footer>
<script src="../assets/data.js"></script>
<script src="../assets/site.js"></script>
<script src="../assets/motion.js"></script>
</body>
</html>
''')


# ---------- shared pieces ----------
WIDE = {"desert-noon", "sea-air", "city-gold", "red-coat", "concrete", "harbor-dusk"}


def img(n, alt="", sizes="50vw", style=""):
    w = 2400 if n in WIDE else 1800
    st = f' style="{style}"' if style else ""
    return f'<img src="../assets/photos/{n}-900.jpg" srcset="../assets/photos/{n}-900.jpg 900w, ../assets/photos/{n}.jpg {w}w" sizes="{sizes}" alt="{alt}"{st}>'


def icon(n):
    return f'<span data-icon="{n}"></span>'


def banner(photo, title, line, pos="50% 30%"):
    """Dark monochrome band with a spaced title between two rules (from the black-and-white sample)."""
    return f'<section class="banner">{img(photo, "", "100vw", f"object-position:{pos}")}<div><h1>{title}</h1><p>{line}</p></div></section>'


def cap(title, line=""):
    return f'<div class="cap"><h2>{title}</h2>{f"<p>{line}</p>" if line else ""}</div>'


def tabs(options):
    return '<div class="tabs" data-filter>' + "".join(
        f'<button data-v="{v}" aria-pressed="{str(i == 0).lower()}">{t}</button>' for i, (v, t) in enumerate(options)) + "</div>"


def shot(n, c, alt):
    return f'<figure><button data-shot="{n}" aria-label="Open {c}">{img(n, alt, "(max-width:820px) 50vw, 33vw")}</button><figcaption>{c}</figcaption></figure>'


SETS = ["Studio", "Evening", "Black and white", "On location"]
AGE = '<p class="note">18+ only. Age and identity verification are required before paid access.</p>'
WORK = '''<section class="work"><div class="wrap"><div><p class="lab">Booking</p><h2>Work with me</h2></div><i></i><div><p>Interested in a shoot, collaboration, or appearance? Let’s create something together.</p><a class="btn cut" href="contact.html?about=booking">Get in touch</a></div></div></section>'''
INSTA = f'''<section class="banner insta">{img("harbor-dusk", "", "100vw", "object-position:50% 40%")}<div><p class="lab">On Instagram</p><h2>Follow along</h2><ul class="slashes"><li>Behind the scenes</li><li>New shoots</li><li>Travel</li><li>More</li></ul><button class="btn ghost" data-say="Annette’s Instagram link goes here.">Follow on Instagram</button></div></section>'''
MAIL = '''<section class="band mist"><div class="wrap signup"><div><h2>Don’t be <em>a stranger.</em></h2><p class="muted" style="margin-top:12px">Leave your email for news from my world.</p></div>
<form class="mail" data-thanks="Thank you. This is a draft, so nothing was sent."><label class="sr" for="em">Email address</label><input id="em" type="email" required placeholder="Your email address" autocomplete="email"><button class="btn">Keep me close</button></form></div></section>'''
WAYS = f'''<div class="ways">
<div>{icon("photo")}<h3>Look around for free</h3><p>Browse the public gallery as long as you like. Previews are for viewing, not for use in your own work.</p><a class="more" href="gallery.html">Open the gallery</a></div>
<div>{icon("heart")}<h3>Join and use the gallery</h3><p>A paid plan gives you a written license to use gallery photos, plus new photos and videos made for members.</p><a class="more" href="membership.html">Compare plans</a></div>
<div>{icon("bag")}<h3>Buy just one photo</h3><p>Found the one you need? Pay once and download it full size with its own license. No subscription.</p><a class="more" href="shop.html">Visit the shop</a></div>
</div>'''


def steps(now):
    names = ["Cart", "Details and payment", "Download"]
    return '<ol class="steps" aria-label="Checkout progress">' + "".join(
        f'<li{" aria-current=step" if i == now else ""}{" class=done" if i < now else ""}><b>{i + 1}</b>{t}</li>' for i, t in enumerate(names)) + "</ol>"


# ---------- home ----------
page("index", "Annette David", f'''
<section class="hero"><div class="silk"></div><div class="wrap"><div class="say">
<h1><span class="ln"><span>Annette</span></span> <span class="ln"><span>David</span></span></h1>
<p class="tag">Come a little closer.</p><p>Model, and the face behind Mkrad Entertainment. This is my portfolio, my photo library, and a few things I only share here.</p>
<div class="btns"><a class="btn" href="membership.html">Explore memberships</a><a class="btn line" href="gallery.html">Browse the gallery</a></div></div>
<div class="portrait"><div class="arch">{img("lilac-gown", "Woman in a full lilac gown leaning on a white panelled wall", "(max-width:820px) 80vw, 430px")}{img("emerald", "", "(max-width:820px) 80vw, 430px", "object-position:50% 30%")}{img("tall-grass", "", "(max-width:820px) 80vw, 430px", "object-position:50% 20%")}</div>{img("soft-knit", "", "170px", "object-position:50% 20%")}</div></div></section>
<section class="band"><div class="wrap"><div class="head"><h2>A little <em>preview.</em></h2><p>Studio portraits, evening gowns, and whatever the light was doing that day.</p></div>
<div class="collage"><div class="a">{shot("garden-steps", "Garden steps", "Woman in a flowing black gown on steps below pink flowers")}</div>
<div class="b">{shot("desert-noon", "Desert noon", "Woman in dark glasses against an orange wall")}{shot("sea-air", "Sea air", "Woman in a pale jacket by a calm sea at dusk")}</div>
<div class="c">{shot("rose-satin", "Rose satin", "Woman in a rose satin gown on old stone steps")}</div></div>
<p style="margin-top:28px"><a class="more" href="gallery.html">See the full gallery</a></p></div></section>
<section class="wrap" style="padding-bottom:clamp(56px,7.5vw,112px)"><h2 style="margin-bottom:36px">Three ways to <em>enjoy the photos</em></h2>{WAYS}</section>
<section class="band lilac"><div class="silk"></div><div class="wrap"><div class="center"><h2>Your invitation <em>inside.</em></h2><p>Choose how close you’d like to be.</p></div><div class="plans" data-plans></div>{AGE}</div></section>
<section class="band"><div class="wrap"><div class="head"><h2>New for <em>members</em></h2><a class="more" href="members.html">All member updates</a></div><div class="posts" data-posts></div></div></section>
<section class="band mist"><div class="wrap"><div class="head"><h2>Take one <em>home</em></h2><a class="more" href="shop.html">Shop all photos</a></div><div class="goods" data-goods></div></div></section>
<section class="band"><div class="wrap pair"><div class="duo">{img("red-coat", "Woman with long blonde hair in a red coat at sunset")}{img("window-light", "Woman in black with window light behind her")}</div>
<div class="stack"><h2>A little more <em>behind the smile.</em></h2><p>Welcome! I’m the creator behind Mkrad Entertainment. This is my home for photography, creative projects, and the moments I want to share with you.</p><p>Have a look around, find your favorites, and stay awhile.</p><a class="more" href="about.html">A little more about me</a></div></div></section>
<section class="reel band"><div class="wrap"><h2>Follow along</h2><p>Behind the scenes, new shoots, travel and everyday moments on Instagram.</p><button class="btn" data-say="Annette’s Instagram link goes here.">Follow on Instagram</button></div><div class="track" aria-hidden="true"></div></section>
{MAIL}{WORK}''', "The official portfolio, photo library and membership of model Annette David.")

# ---------- about ----------
FACTS = "".join(f"<div><dt>{k}</dt><dd>To come from Annette</dd></div>" for k in ["Based in", "Height", "Hair and eyes", "Published in", "Travel"])
page("about", "About me", f'''
{banner("concrete", "Bio", "Model, and one half of Mkrad Entertainment.", "50% 22%")}
<section class="slant"><div class="cutimg">{img("old-master", "Woman in a dark green blazer with braided hair", "45vw", "object-position:50% 18%")}</div>
<div class="txt"><p class="lab under">About me</p><h2 class="name">Annette David</h2><p>I model, and together with my husband Mike I run Mkrad Entertainment.</p><p>This site is where my work lives: the finished pictures, the days behind them, and the photos you can use in projects of your own.</p><a class="btn box" href="#career">Read more about me</a></div></section>
<section class="strip"><ul class="wrap"><li>{icon("camera")}<b>Studio</b><span>Portrait and beauty</span></li><li>{icon("star")}<b>Evening</b><span>Gowns and occasion wear</span></li><li>{icon("pin")}<b>On location</b><span>City, coast and country</span></li><li>{icon("heart")}<b>Members</b><span>Behind the scenes</span></li></ul></section>
<section class="band" id="career"><div class="wrap split2"><div class="plainimg">{img("window-light", "Woman in black with window light behind her", "45vw", "object-position:50% 25%")}</div>
<div class="stack"><p class="lab line">Career</p><h2>My modeling story</h2><p>Annette’s own story goes here: how she started, the shoots she is proudest of, and what she is working on now.</p><p class="muted small">Draft note: we need two or three paragraphs from Annette, and the facts below.</p><dl class="facts">{FACTS}</dl></div></div></section>
<section class="wrap" style="padding-bottom:clamp(56px,7vw,100px)">{cap("Selected work")}
<div class="five">{"".join(f'<button data-shot="{n}" aria-label="Open {t}">{img(n, a, "(max-width:820px) 50vw, 20vw")}</button>' for n, t, a in [("spotlight", "Spotlight", "Woman in a black suit in a circle of light"), ("rose-satin", "Rose satin", "Woman in a rose satin gown on stone steps"), ("veil", "Behind the veil", "Woman with strands of dark hair across her face"), ("camel-coat", "Camel coat", "Woman in an off-shoulder camel coat"), ("red-velvet", "Red velvet", "Woman in a deep red gown")])}</div>
<p class="center" style="margin-top:36px"><a class="btn box" href="gallery.html">View full gallery</a></p></section>
{INSTA}{WORK}''', "About Annette David, model and co-founder of Mkrad Entertainment.")

# ---------- gallery ----------
page("gallery", "Gallery", f'''
{banner("desert-noon", "Gallery", "Studio, evening, black and white, and on location.", "50% 45%")}
<section class="folio"><div class="wrap">{tabs([("All", "All")] + [(s, s) for s in SETS])}<p class="muted center" id="count" role="status"></p></div><div id="grid"></div></section>
<section class="band mist"><div class="wrap signup"><div><p class="lab line">Licensing</p><h2 style="margin-top:14px">Use these photos with permission</h2></div><div class="stack"><p>Paid members get a written license with every download, so there is no question about copyright. Basic covers personal and social use. Premium adds business use.</p><div class="btns"><a class="btn" href="membership.html">Compare plans</a><a class="btn line" href="shop.html">Buy a single photo</a></div></div></div></section>''', "Browse Annette David’s portfolio.")

# ---------- shop ----------
page("shop", "Shop", f'''
<section class="shophead"><div class="wrap"><div><h1>Shop photos</h1><p>Download full size today, with a written license.</p></div>
<fieldset class="seg"><legend>Show prices for</legend><label><input type="radio" name="lic" value="personal"><span>Personal use</span></label><label><input type="radio" name="lic" value="commercial"><span>Commercial use</span></label></fieldset></div></section>
<section class="wrap store"><aside><label class="find" for="q"><span class="sr">Search photos</span>{icon("search")}<input id="q" type="search" placeholder="Search photos"></label>
<details id="filters" open><summary>Filters</summary>
<fieldset id="sets"><legend>Collection</legend>{"".join(f'<label class="opt"><input type="checkbox" value="{s}"><span>{s}</span><output data-set="{s}"></output></label>' for s in SETS)}</fieldset>
<fieldset><legend>Shape</legend>{"".join(f'<label class="opt"><input type="radio" name="shape" value="{v}"><span>{t}</span></label>' for v, t in [("", "Any"), ("Portrait", "Portrait"), ("Landscape", "Landscape")])}</fieldset>
<fieldset><legend>Price</legend>{"".join(f'<label class="opt"><input type="radio" name="max" value="{v}"><span data-cap="{v}">{t}</span></label>' for v, t in [("", "Any"), ("25", "Under $25"), ("30", "Under $30"), ("35", "Under $35")])}</fieldset></details>
<div class="tip"><h3>Need several?</h3><p>Members can use every gallery photo from $8.99 a month.</p><a class="more" href="membership.html">Compare plans</a></div></aside>
<div><div class="bar"><p id="found" role="status" tabindex="-1"></p><div id="active" class="active"></div><label for="sort">Sort by <select id="sort"><option value="new">Newest</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="name">Name</option></select></label></div><div class="goods" id="goods"></div></div></section>
<section class="strip"><ul class="wrap"><li>{icon("down")}<b>Instant download</b><span>Full size, no watermark</span></li><li>{icon("doc")}<b>Written license</b><span>With your name on it</span></li><li>{icon("shield")}<b>Secure checkout</b><span>Handled by the payment provider</span></li><li>{icon("mail")}<b>Real help</b><span><a href="contact.html">Ask about a photo</a></span></li></ul></section>''', "Buy individual photos with a license.")

page("product", "Photo", '''
<section class="wrap" style="padding-block:26px 88px"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><a href="shop.html">Shop</a><span id="crumb" aria-current="page"></span></nav><div class="prod" id="prod"></div></section>
<section class="band mist"><div class="wrap"><div class="head"><h2>You might also like</h2><a class="more" href="shop.html">Shop all photos</a></div><div class="goods" id="also"></div></div></section>''', "Buy this photo with a license.")

page("cart", "Your cart", f'''
<section class="wrap plainhead">{steps(0)}<h1>Your cart</h1></section><section class="wrap" id="cart" style="padding-bottom:96px"></section>''', "Your cart.")

page("checkout", "Checkout", f'''
<section class="wrap plainhead" id="checkout" style="padding-bottom:96px">{steps(1)}<h1 style="margin-bottom:36px">Checkout</h1><div class="split"><form class="form" id="co">
<div class="two"><label for="fn">Full name<input id="fn" autocomplete="name" required></label><label for="ce">Email<input id="ce" type="email" autocomplete="email" required></label></div><p class="small muted">Your name goes on the license. Your download link goes to this email.</p>
<div class="pay"><h3>Payment</h3><p style="margin-top:8px">The payment provider’s secure card form appears here in the live site. This draft does not ask for card details.</p></div>
<label class="opt" for="ag"><input type="checkbox" id="ag" required><span>I am 18 or older and I agree to the <a href="legal.html#terms">terms</a> and the <a href="legal.html#licenses">photo license</a>.</span></label>
<button class="btn" id="pay">Place order</button></form><aside class="panel"><h2 style="font-size:28px;margin-bottom:14px">Your order</h2><div id="order"></div></aside></div></section>''', "Checkout.")

# ---------- membership ----------
ROWS = [("Browse the public gallery", "Yes", "Yes", "Yes"), ("Full-size downloads", "No", "Yes", "Yes"), ("Personal and social use", "No", "Yes", "Yes"), ("Business and commercial use", "No", "No", "Yes"), ("Member photo sets", "No", "Selected", "All"), ("Member videos", "No", "No", "All")]
QS = [("Can I use the free photos in my own work?", "No. The free gallery is for viewing. A paid plan or a single-photo purchase comes with a license to use the photo."),
      ("What if I only need one photo?", "Buy it from the shop. You pay once and get the full-size file with its license."),
      ("How often is new content added?", "Annette posts new photos and videos to the member area. Her posting schedule will be confirmed here."),
      ("What happens to my license if I cancel?", "To be confirmed with Mike and Annette. Our suggestion: anything downloaded while you were a member stays licensed."),
      ("Why do you verify age?", "Paid access is for adults only, so age and identity are checked once before a paid plan starts.")]
page("membership", "Membership", f'''
{banner("red-coat", "Membership", "Choose how close you’d like to be.", "50% 38%")}
<section class="band lilac"><div class="silk"></div><div class="wrap">{cap("The plans", "Every paid plan includes a license to use my gallery photos, and new content in the member area.")}<div class="plans" data-plans></div>{AGE}</div></section>
<section class="band"><div class="wrap">{cap("What’s included")}<div class="scroll"><table><thead><tr><th><span class="sr">Feature</span></th><th>Free</th><th>Basic</th><th>Premium</th></tr></thead><tbody>{"".join(f"<tr><th scope=row>{a}</th><td>{b}</td><td>{c}</td><td>{d}</td></tr>" for a, b, c, d in ROWS)}</tbody></table></div></div></section>
<section class="band mist"><div class="wrap">{cap("Recent updates", "Photos, videos and notes from the member area.")}<div class="posts" data-posts></div></div></section>
<section class="band" id="questions"><div class="wrap split2"><div class="plainimg">{img("noir-suit", "Woman seated in a black trouser suit", "45vw", "object-position:50% 15%")}</div><div><p class="lab line">Questions</p><h2 style="margin:14px 0 20px">Good to know</h2>{"".join(f'<details class="q"{" open" if i == 0 else ""}><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(QS))}</div></div></section>{WORK}''', "Compare Free, Basic and Premium membership.")

page("members", "Member updates", f'''
{banner("city-gold", "Updates", "New photos, films and notes, for members first.", "50% 55%")}
<section class="wrap" style="padding-top:52px"><h2 id="hello">Member updates</h2><p id="status" class="muted" style="margin:10px 0 26px"></p><div id="acct"></div></section>
<section class="wrap" style="padding-block:56px 96px">{tabs([("All", "All"), ("photo", "Photos"), ("video", "Videos")])}<div class="posts blog" id="feed"></div></section>''', "Photos and videos for members.")

# ---------- account ----------
page("signup", "Join", f'''
<section class="login">{img("veil", "Woman with strands of dark hair across her face", "50vw", "object-position:50% 25%")}<div><h1>Come <em>on in</em></h1><form class="form" id="join">
<fieldset><legend>Your plan</legend><div id="pick" style="display:grid;gap:10px"></div></fieldset>
<label for="sn">Name<input id="sn" autocomplete="name" required></label><label for="se">Email<input id="se" type="email" autocomplete="email" required></label><label for="sp">Password<input id="sp" type="password" minlength="8" autocomplete="new-password" required></label>
<label class="opt" for="sa"><input type="checkbox" id="sa" required><span>I am 18 or older and I agree to the <a href="legal.html#terms">terms</a>.</span></label>
<button class="btn wide">Create my account</button><p class="small muted">Design draft: use any made-up details. Nothing is saved or sent.</p><p>Already a member? <a href="login.html">Log in</a></p></form></div></section>''', "Create an account.")

page("login", "Log in", f'''
<section class="login">{img("emerald", "Woman with long dark hair in an emerald top", "50vw", "object-position:50% 35%")}<div><h1>Welcome <em>back</em></h1><form class="form" id="log">
<label for="le">Email<input id="le" type="email" autocomplete="email" required></label><label for="lp">Password<input id="lp" type="password" autocomplete="current-password" required></label>
<button class="btn wide">Log in</button><p class="small muted">Design draft: any made-up details will open the Basic member view.</p>
<p><button type="button" class="btn line wide" data-say="In the live site this emails a reset link.">Forgot your password?</button></p><p>New here? <a href="signup.html">Create an account</a></p></form></div></section>''', "Log in.")

# ---------- contact and legal ----------
page("contact", "Contact", f'''
{banner("sea-air", "Connect", "Bookings, collaborations, or just a question.", "50% 40%")}
<section class="slant"><div class="cutimg">{img("tweed", "Woman in a tweed dress with a jacket over her shoulder", "45vw", "object-position:50% 20%")}</div>
<div class="txt"><p class="lab under">Connect</p><h2 class="name">Work with me</h2><p>Tell me about your shoot, your project, or a question about a photo, and I’ll get back to you.</p>
<ul class="reach"><li>{icon("mail")}Booking email, to come from Annette</li><li>{icon("pin")}City and travel details, to come from Annette</li><li>{icon("bag")}<a href="shop.html">Looking to buy a photo? Visit the shop</a></li></ul></div></section>
<section class="band mist"><div class="wrap" style="max-width:860px">{cap("Send a message")}
<form class="form panel" data-thanks="Thank you. This is a draft, so nothing was sent."><div class="two"><label for="cn">Name<input id="cn" autocomplete="name" required></label><label for="cm">Email<input id="cm" type="email" autocomplete="email" required></label></div>
<div class="two"><label for="topic">What is it about?<select id="topic"><option value="general">General question</option><option value="booking">Booking or collaboration</option><option value="license">Using a photo</option><option value="member">My membership</option></select></label><label for="when">Date, if you have one<input id="when" type="date"></label></div>
<label for="msg">Message<textarea id="msg" required></textarea></label><button class="btn">Send message</button></form></div></section>{INSTA}''', "Contact Annette David for bookings and questions.")

page("legal", "The details", f'''
{banner("harbor-dusk", "The details", "Licenses, terms, privacy and content.", "50% 40%")}
<section class="wrap band docs"><nav aria-label="On this page"><a href="#licenses">Photo licenses</a><a href="#terms">Terms of service</a><a href="#privacy">Privacy policy</a><a href="#content">Content policy</a></nav><div>
<p class="muted">Outline only. The final wording should come from Mkrad Entertainment’s lawyer before launch.</p>
<h2 id="licenses">Photo licenses</h2><div class="scroll"><table><thead><tr><th><span class="sr">Use</span></th><th>Personal</th><th>Commercial</th></tr></thead><tbody>
<tr><th scope="row">Comes with</th><td>Basic plan, or a personal single photo</td><td>Premium plan, or a commercial single photo</td></tr><tr><th scope="row">Personal projects and social posts</th><td>Yes</td><td>Yes</td></tr><tr><th scope="row">Business websites, ads and print</th><td>No</td><td>Yes</td></tr><tr><th scope="row">Reselling or sharing the file</th><td>No</td><td>No</td></tr></tbody></table></div>
<h2 id="terms">Terms of service</h2><p>Will cover accounts, monthly renewal, cancellation, refunds and the 18+ requirement.</p><h2 id="privacy">Privacy policy</h2><p>Will cover what is collected, how payment and age checks are handled, and how to have data removed.</p><h2 id="content">Content policy</h2><p>Will cover what is published here, who appears in it, and how to report a photo used without permission.</p></div></section>''', "License and policy outline.")
print("Built light/ and dark/")
