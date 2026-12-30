#!/usr/bin/env python3
"""Writes the light/ and dark/ page sets from one source, so both always match.
Run after editing any page below:  python3 build.py
Styles, scripts, sample data and photos live in assets/ and are shared by both sets.
The site is branded MySteamySecrets. The client wants no personal names, and the company only in the footer rights line."""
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
<title>{title if name == "index" else title + " | MySteamySecrets"}</title>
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
<script src="../assets/logo.js"></script>
<script src="../assets/data.js"></script>
<script src="../assets/site.js"></script>
<script src="../assets/motion.js"></script>
</body>
</html>
''')


def img(n, alt="", sizes="50vw", style=""):
    st = f' style="{style}"' if style else ""
    return f'<img src="../assets/photos/{n}-900.jpg" srcset="../assets/photos/{n}-900.jpg 900w, ../assets/photos/{n}.jpg 1800w" sizes="{sizes}" alt="{alt}"{st}>'


def icon(n):
    return f'<span data-icon="{n}"></span>'


def tabs(options):
    return '<div class="tabs" data-filter>' + "".join(
        f'<button data-v="{v}" aria-pressed="{str(i == 0).lower()}">{t}</button>' for i, (v, t) in enumerate(options)) + "</div>"


def steps(now):
    names = ["Cart", "Details and payment", "Download"]
    return '<ol class="steps" aria-label="Checkout progress">' + "".join(
        f'<li{" aria-current=step" if i == now else ""}{" class=done" if i < now else ""}><b>{i + 1}</b>{t}</li>' for i, t in enumerate(names)) + "</ol>"


SETS = ["Barefoot", "Heels and sandals", "Black and white", "Outdoors"]
AGE = '<p class="note">18+ only. Age and identity verification are required before paid access.</p>'

# ---------- home: photos first, then one clear way in ----------
page("index", "MySteamySecrets", '''
<h1 class="sr">MySteamySecrets</h1>
<section class="wall" aria-label="Photos"><div id="grid"></div></section>
<section class="more-inside"><div class="silk"></div><div class="wrap"><h2>There’s more <em>inside.</em></h2><p>Members see the full photo sets and videos, from $8.99 a month.</p><div class="btns"><a class="btn" href="membership.html">Become a member</a><a class="btn line" href="shop.html">Buy single photos</a></div></div></section>
<div class="joinbar"><a class="btn" href="membership.html">See more, from $8.99 a month</a></div>''', "Modeling photos, membership and single photo downloads.")

# ---------- membership ----------
QS = [("What do I get as a member?", "The full photo sets and videos in the member area, and photos without the watermark. New content is added there first."),
      ("Can I use the photos in my own work?", "Paid plans include a license. Basic covers personal projects and social posts. Premium adds business and commercial use."),
      ("What if I only want one photo?", "The shop sells single photos. You pay once and download the full-size file with its license."),
      ("Can I cancel?", "Yes, at any time from your account. You keep access until the end of the month you paid for.")]
page("membership", "Membership", f'''
<section class="band lilac"><div class="silk"></div><div class="wrap"><div class="center"><h1>Become a <em>member</em></h1><p>Pick a plan and see the rest.</p></div><div class="plans" data-plans></div>{AGE}</div></section>
<section class="band" id="questions"><div class="wrap" style="max-width:820px"><h2 style="margin-bottom:20px">Good to know</h2>{"".join(f'<details class="q"{" open" if i == 0 else ""}><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(QS))}</div></section>''', "Compare Free, Basic and Premium membership.")

page("members", "Member area", f'''
<section class="wrap" style="padding-top:52px"><h1 id="hello">Member area</h1><p id="status" class="muted" style="margin:14px 0 26px"></p><div id="acct"></div></section>
<section class="wrap" style="padding-block:56px 96px">{tabs([("All", "All"), ("photo", "Photos"), ("video", "Videos")])}<div class="posts blog" id="feed"></div></section>''', "Photos and videos for members.")

# ---------- shop: feet photography only ----------
page("shop", "Shop", f'''
<section class="shophead"><div class="wrap"><div><h1>Feet photography</h1><p>Single photos, full size, with a written license.</p></div>
<fieldset class="seg"><legend>Show prices for</legend><label><input type="radio" name="lic" value="personal"><span>Personal use</span></label><label><input type="radio" name="lic" value="commercial"><span>Commercial use</span></label></fieldset></div></section>
<section class="wrap store"><aside><label class="find" for="q"><span class="sr">Search photos</span>{icon("search")}<input id="q" type="search" placeholder="Search photos"></label>
<details id="filters" open><summary>Filters</summary>
<fieldset id="sets"><legend>Collection</legend>{"".join(f'<label class="opt"><input type="checkbox" value="{s}"><span>{s}</span><output data-set="{s}"></output></label>' for s in SETS)}</fieldset>
<fieldset><legend>Shape</legend>{"".join(f'<label class="opt"><input type="radio" name="shape" value="{v}"><span>{t}</span></label>' for v, t in [("", "Any"), ("Portrait", "Portrait"), ("Landscape", "Landscape")])}</fieldset>
<fieldset><legend>Price</legend>{"".join(f'<label class="opt"><input type="radio" name="max" value="{v}"><span data-cap="{v}">{t}</span></label>' for v, t in [("", "Any"), ("25", "Under $25"), ("30", "Under $30"), ("35", "Under $35")])}</fieldset></details>
<div class="tip"><h3>Want to see more?</h3><p>Members get new photo sets and videos, from $8.99 a month.</p><a class="more" href="membership.html">Compare plans</a></div></aside>
<div><div class="bar"><p id="found" role="status" tabindex="-1"></p><div id="active" class="active"></div><label for="sort">Sort by <select id="sort"><option value="new">Newest</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="name">Name</option></select></label></div><div class="goods" id="goods"></div></div></section>
<section class="strip"><ul class="wrap"><li>{icon("down")}<b>Instant download</b><span>Full size, no watermark</span></li><li>{icon("doc")}<b>Written license</b><span>With your name on it</span></li><li>{icon("shield")}<b>Secure checkout</b><span>Handled by the payment provider</span></li><li>{icon("mail")}<b>Need help?</b><span><a href="contact.html">Ask about a photo</a></span></li></ul></section>''', "Buy single feet photography images with a license.")

page("product", "Photo", '''
<section class="wrap" style="padding-block:26px 88px"><nav class="crumbs" aria-label="Breadcrumb"><a href="shop.html">Shop</a><span id="crumb" aria-current="page"></span></nav><div class="prod" id="prod"></div></section>
<section class="band mist"><div class="wrap"><div class="head"><h2>You might also like</h2><a class="more" href="shop.html">Shop all photos</a></div><div class="goods" id="also"></div></div></section>''', "Buy this photo with a license.")

page("cart", "Your cart", f'''
<section class="wrap plainhead">{steps(0)}<h1>Your cart</h1></section><section class="wrap" id="cart" style="padding-bottom:96px"></section>''', "Your cart.")

page("checkout", "Checkout", f'''
<section class="wrap plainhead" id="checkout" style="padding-bottom:96px">{steps(1)}<h1 style="margin-bottom:36px">Checkout</h1><div class="split"><form class="form" id="co">
<div class="two"><label for="fn">Full name<input id="fn" autocomplete="name" required></label><label for="ce">Email<input id="ce" type="email" autocomplete="email" required></label></div><p class="small muted">Your name goes on the license. Your receipt goes to this email.</p>
<div class="pay"><h3>Payment</h3><p style="margin-top:8px">The payment provider’s secure card form appears here in the live site. This draft does not ask for card details.</p></div>
<label class="opt" for="ag"><input type="checkbox" id="ag" required><span>I am 18 or older and I agree to the <a href="legal.html#terms">terms</a> and the <a href="legal.html#licenses">photo license</a>.</span></label>
<button class="btn" id="pay">Place order</button></form><aside class="panel"><h2 style="font-size:28px;margin-bottom:14px">Your order</h2><div id="order"></div></aside></div></section>''', "Checkout.")

# ---------- account ----------
page("signup", "Join", f'''
<section class="login">{img("veil", "Woman with strands of dark hair across her face", "50vw", "object-position:50% 25%")}<div><h1>Come <em>on in</em></h1><form class="form" id="join">
<fieldset><legend>Your plan</legend><div id="pick" style="display:grid;gap:10px"></div></fieldset>
<label for="sn">Name<input id="sn" autocomplete="name" required></label><label for="se">Email<input id="se" type="email" autocomplete="email" required></label><label for="sp">Password<input id="sp" type="password" minlength="8" autocomplete="new-password" required></label>
<label class="opt" for="sa"><input type="checkbox" id="sa" required><span>I am 18 or older and I agree to the <a href="legal.html#terms">terms</a>.</span></label>
<button class="btn wide">Create my account</button><p class="small muted">Design draft: use any made-up details. Nothing is saved or sent.</p><p>Already a member? <a href="login.html">Log in</a></p></form></div></section>''', "Create an account.")

page("login", "Log in", f'''
<section class="login">{img("window-light", "Woman in black with window light behind her", "50vw", "object-position:50% 30%")}<div><h1>Welcome <em>back</em></h1><form class="form" id="log">
<label for="le">Email<input id="le" type="email" autocomplete="email" required></label><label for="lp">Password<input id="lp" type="password" autocomplete="current-password" required></label>
<button class="btn wide">Log in</button><p class="small muted">Design draft: any made-up details will open the Basic member view.</p>
<p><button type="button" class="btn line wide" data-say="In the live site this emails a reset link.">Forgot your password?</button></p><p>New here? <a href="signup.html">Create an account</a></p></form></div></section>''', "Log in.")

# ---------- help and legal ----------
page("contact", "Help", '''
<section class="wrap band" style="max-width:820px"><h1>Need <em>help?</em></h1><p class="muted" style="margin:14px 0 32px">Send a message about your membership, an order or a photo.</p>
<form class="form panel" data-thanks="Thank you. This is a draft, so nothing was sent."><div class="two"><label for="cn">Name<input id="cn" autocomplete="name" required></label><label for="cm">Email<input id="cm" type="email" autocomplete="email" required></label></div>
<label for="topic">What is it about?<select id="topic"><option>My membership</option><option>An order or download</option><option>Using a photo</option><option>Something else</option></select></label>
<label for="msg">Message<textarea id="msg" required></textarea></label><button class="btn">Send message</button></form></section>''', "Get help with a membership or an order.")

page("legal", "Terms and policies", '''
<section class="wrap plainhead" style="padding-top:56px"><h1>Terms and policies</h1></section>
<section class="wrap docs" style="padding-block:20px 96px"><nav aria-label="On this page"><a href="#licenses">Photo licenses</a><a href="#terms">Terms of service</a><a href="#privacy">Privacy policy</a><a href="#content">Content policy</a></nav><div>
<p class="muted">Outline only. A lawyer should supply the final wording before launch.</p>
<h2 id="licenses">Photo licenses</h2><div class="scroll"><table><thead><tr><th><span class="sr">Use</span></th><th>Personal</th><th>Commercial</th></tr></thead><tbody>
<tr><th scope="row">Comes with</th><td>Basic plan, or a personal single photo</td><td>Premium plan, or a commercial single photo</td></tr><tr><th scope="row">Personal projects and social posts</th><td>Yes</td><td>Yes</td></tr><tr><th scope="row">Business websites, ads and print</th><td>No</td><td>Yes</td></tr><tr><th scope="row">Reselling or sharing the file</th><td>No</td><td>No</td></tr></tbody></table></div>
<h2 id="terms">Terms of service</h2><p>Will cover accounts, monthly renewal, cancellation, refunds and the 18+ requirement.</p><h2 id="privacy">Privacy policy</h2><p>Will cover what is collected, how payment and age checks are handled, and how to have data removed.</p><h2 id="content">Content policy</h2><p>Will cover what is published here, who appears in it, and how to report a photo used without permission.</p></div></section>''', "License and policy outline.")
print("Built light/ and dark/")
