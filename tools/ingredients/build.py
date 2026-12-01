"""Builds the ingredient pages into /ingredients. Run: python3 tools/ingredients/build.py

COPY RULES (UK food supplement law, GB NHC register):
- Say what each ingredient IS, where it COMES FROM, how much is in a scoop, and how to take it sensibly.
- Never say what an ingredient DOES in the body (that is a health claim), apart from the exact authorised
  zinc wording below. No "supports", "helps", "gut", "digestion", "immune" (except the authorised zinc claim),
  "barrier", "prebiotic", "energy", "sleep", "antioxidant", "anti-ageing", "recovery".
- No disease or symptom-relief language. Safety notes are fine and encouraged.
- Amounts come from specification JMV02 (11.6 g scoop). Update here if the spec changes.
"""
import pathlib, html, re, json
ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "ingredients"
CSS_BASE = re.search(r'CSS = """(.*?)"""', (ROOT / "tools/journal/build.py").read_text(), re.S).group(1)

ZINC_CLAIM = "Zinc contributes to normal protein synthesis and has a role in the process of cell division."
WHY_NOT = ("UK law only lets food supplement brands describe effects that have been formally assessed and authorised. "
           "For most of the ingredients in Jamivia, none have been authorised yet, so we don't tell you what they do. "
           "Instead we tell you what we can stand behind: what each one is, where it comes from, and exactly how much is in every scoop.")
GENERAL_SAFETY = ("Jamivia is a food supplement for adults. If you are pregnant, breastfeeding, taking medication or under medical "
                  "supervision, speak to your doctor or pharmacist before use. Do not exceed one scoop a day.")

ING = [
 dict(slug="l-glutamine", name="L-Glutamine", colour="#CDB07A", per="4.99 g", pct=43.1, tub="149.7 g",
  extra=("Joint largest", "ingredient"),
  dek="The joint-largest ingredient in every scoop: a single amino acid, in the same form found in food.",
  facts=[("Type", "Amino acid, L-form"), ("Formula", "C<sub>5</sub>H<sub>10</sub>N<sub>2</sub>O<sub>3</sub> · 146.14 g/mol"),
         ("Structure", "H₂N–CO–CH₂–CH₂–CH(NH₂)–COOH"), ("Found in", "Meat, fish, eggs, dairy, beans, lentils"),
         ("Made by", "Fermentation, then purification"), ("Taste", "Faintly chalky")],
  body="""
<h2>What it is</h2>
<p>L-glutamine is one of the twenty amino acids that make up the proteins in our food. Nutritionists class it as "non-essential", which simply means it isn't strictly required from the diet. The "L" refers to the form of the molecule: L-glutamine is the version found in nature and in food.</p>
<p>It is the most abundant free amino acid in human blood and muscle, and it is also one of the most common amino acids in ordinary food protein.</p>
<h2>Where it comes from</h2>
<p>In food, glutamine comes with protein: meat, fish, eggs and dairy, and plant sources such as beans, lentils and tofu. Smaller amounts are found in vegetables like cabbage and spinach.</p>
<p>The glutamine in supplements is almost always made by fermentation. Microorganisms are fed plant sugars, produce glutamine as they grow, and the glutamine is then separated, purified and crystallised into a fine white powder. Chemically it is identical to the glutamine in food.</p>
<h2>In your diet</h2>
<p>Estimates of how much glutamine a typical diet provides vary, but are usually put at a few grams a day, depending on how much protein you eat.</p>
<h2>Why 5 g</h2>
<p>Glutamine is the anchor of the formula. Dr Jameel chose it after years of reading the research, and gave it the largest share of the scoop, alongside PHGG. The specification lists 4.99 g, which we round to 5 g.</p>
<p>Five grams is a familiar serving size for glutamine powders, and it dissolves fully in a glass of water.</p>
<h2>Good to know</h2>
<ul>
<li><b>Mix it just before drinking.</b> Glutamine slowly breaks down once it is dissolved, so don't make your drink up hours in advance.</li>
<li><b>Check first if you have liver or kidney disease</b>, or have been told to limit your protein intake. Ask your doctor before taking an amino acid supplement.</li>
</ul>
"""),
 dict(slug="phgg", name="PHGG", full="Partially hydrolysed guar gum", colour="#7C9080", per="4.99 g", pct=43.1, tub="149.7 g",
  extra=("4.2 g", "fibre per scoop"),
  dek="Partially hydrolysed guar gum: soluble fibre from the cluster bean, processed so it dissolves almost clear.",
  facts=[("Type", "Soluble dietary fibre, about 85% fibre"), ("Plant", "Cluster bean, <i>Cyamopsis tetragonoloba</i>"),
         ("Structure", "Galactomannan: a chain of mannose with galactose side units"), ("Grown in", "Mainly India"),
         ("Made by", "Enzymes gently shorten the chains of guar gum"), ("Taste", "Virtually neutral")],
  body="""
<h2>What it is</h2>
<p>PHGG stands for partially hydrolysed guar gum. It is a soluble dietary fibre, made from the seed of the cluster bean, a legume grown mainly in India as a drought-tolerant crop.</p>
<p>The fibre in the bean is a galactomannan: a long chain of a sugar called mannose, with single units of another sugar, galactose, branching off it. On its own it is known as guar gum, and you'll find it on ingredient lists as E412, where it is used to thicken sauces and ice cream.</p>
<h2>Where it comes from</h2>
<p>Guar gum is made by grinding the inner part of the seed. In that form it turns water thick and gloopy, which is great for a sauce but not for a daily drink.</p>
<p>To make PHGG, guar gum is treated with an enzyme that cuts its long chains into shorter ones. That one step changes how it behaves: it dissolves in water almost clear, without thickening, and has virtually no taste. It is still fibre. In the powder we use, about 85% of the weight is dietary fibre.</p>
<h2>In your diet</h2>
<p>UK government advice is for adults to eat 30 g of fibre a day. On average, adults in the UK eat around 20 g. The 4.99 g of PHGG in a scoop gives you about 4.2 g of fibre, roughly a seventh of the 30 g.</p>
<p>Because the powder is 36% fibre by weight, Jamivia is <b>high in fibre</b>.</p>
<h2>Why 5 g</h2>
<p>Enough to make a real contribution to your daily fibre, and gentle enough to build up to. It shares the largest place in the formula with L-glutamine.</p>
<h2>Good to know</h2>
<ul>
<li><b>Build up gradually.</b> NHS advice is to increase fibre slowly and drink plenty of fluids, because a sudden jump can cause wind or bloating. That's why we suggest starting with half a scoop and increasing to a full scoop as tolerated.</li>
<li><b>If you take regular medicines,</b> ask your pharmacist whether to take them at a different time of day from a fibre supplement.</li>
<li><b>Guar is a legume.</b> It is not one of the 14 allergens that must be declared by law, but if you know you react to guar gum, don't take Jamivia.</li>
<li><b>PHGG is not a probiotic.</b> It contains no live bacteria.</li>
</ul>
"""),
 dict(slug="glycine", name="Glycine", colour="#E6DCC4", per="999 mg", pct=8.6, tub="30.0 g",
  extra=("Lightly", "sweet"),
  dek="The smallest amino acid. Its natural, mild sweetness rounds out the blend, so nothing else needs adding.",
  facts=[("Type", "Amino acid"), ("Formula", "C<sub>2</sub>H<sub>5</sub>NO<sub>2</sub> · 75.07 g/mol"),
         ("Structure", "H₂N–CH₂–COOH"), ("Found in", "Gelatin, bone broth, meat, fish, poultry skin, beans"),
         ("Made by", "Chemical synthesis, purified to food grade"), ("Taste", "Mildly sweet")],
  body="""
<h2>What it is</h2>
<p>Glycine is the smallest of the amino acids that make up proteins. Where every other amino acid has a side chain, glycine has a single hydrogen atom, which makes it the simplest.</p>
<p>Its name comes from the Greek <em>glykys</em>, meaning sweet, and it does taste mildly sweet.</p>
<h2>Where it comes from</h2>
<p>Glycine is found in all protein foods, and it is especially plentiful in collagen-rich foods: gelatin, bone broth, the skin of poultry and fish, and slow-cooked cuts of meat. Beans and lentils contain it too.</p>
<p>The glycine used in supplements and food is usually made by chemical synthesis and then purified to food grade. The result is the same molecule as the glycine in food.</p>
<h2>In your diet</h2>
<p>Estimates usually put the amount from a typical diet at a few grams a day, more if you eat plenty of collagen-rich foods.</p>
<h2>Why 1 g</h2>
<p>Glycine earns its place partly through taste. Its natural sweetness softens the flavour of the blend, so Jamivia needs no sweeteners or flavourings. One gram (999 mg in the specification) is a modest amount, well within what a normal diet provides.</p>
<h2>Good to know</h2>
<p>There are no specific warnings for glycine at this amount. The general advice on the label applies.</p>
"""),
 dict(slug="taurine", name="Taurine", colour="#A88A57", per="499 mg", pct=4.3, tub="15.0 g",
  extra=("Half", "a can's worth"),
  dek="Found naturally in fish, meat and the human body, and made for supplements without using animals.",
  facts=[("Type", "Amino sulfonic acid"), ("Formula", "C<sub>2</sub>H<sub>7</sub>NO<sub>3</sub>S · 125.15 g/mol"),
         ("Structure", "H₂N–CH₂–CH₂–SO₃H"), ("Found in", "Fish, shellfish, meat, dark poultry meat, dairy"),
         ("Made by", "Chemical synthesis, not from animals"), ("Taste", "Faintly tart")],
  body="""
<h2>What it is</h2>
<p>Taurine is often called an amino acid, but strictly speaking it is an amino sulfonic acid: it carries a sulfur-containing group where amino acids carry a carboxyl group. Unlike the amino acids, it isn't used to build proteins. It is found free in the body's tissues.</p>
<p>Its name comes from the Latin <em>taurus</em>, bull, because it was first isolated from ox bile in 1827.</p>
<h2>Where it comes from</h2>
<p>In food, taurine comes almost entirely from animal sources: fish and shellfish, meat, and the darker meat of poultry, with smaller amounts in dairy. Plant foods contain little or none.</p>
<p>The taurine used in supplements and drinks is made by chemical synthesis. Despite the name, it is not taken from animals.</p>
<h2>In your diet</h2>
<p>How much you get from food depends heavily on what you eat: more if you eat fish and meat, very little on a plant-based diet. For reference, a standard 250 ml energy drink typically contains 1,000 mg. A scoop of Jamivia contains about half that, without the caffeine or sugar.</p>
<h2>Why 500 mg</h2>
<p>A moderate amount, chosen by Dr Jameel as part of the overall formula. The specification lists 499 mg.</p>
<h2>Good to know</h2>
<p>There are no specific warnings for taurine at this amount. The general advice on the label applies. Jamivia contains no caffeine or stimulants.</p>
"""),
 dict(slug="l-carnosine", name="L-Carnosine", colour="#4E6A5A", per="59 mg", pct=0.5, tub="1.8 g",
  extra=("Two", "amino acids joined"),
  dek="A small molecule made of two amino acids joined together, found naturally in meat and fish.",
  facts=[("Type", "Dipeptide: β-alanine + L-histidine"), ("Formula", "C<sub>9</sub>H<sub>14</sub>N<sub>4</sub>O<sub>3</sub> · 226.23 g/mol"),
         ("Structure", "β-alanyl-L-histidine"), ("Found in", "Beef, pork, chicken, fish"),
         ("Made by", "Synthesis from its two amino acids"), ("Taste", "Not noticeable")],
  body="""
<h2>What it is</h2>
<p>L-carnosine is a dipeptide: two amino acids, beta-alanine and L-histidine, joined by a single bond. It was discovered in 1900 by the Russian chemist Vladimir Gulevich, in an extract of meat, and its name comes from the Latin <em>caro</em>, flesh.</p>
<h2>Where it comes from</h2>
<p>In food, carnosine comes from meat and fish, where it is found in muscle. Plant foods contain essentially none, so people who eat little or no meat get very little from their diet.</p>
<p>For supplements, carnosine is made by joining its two amino acids together, then purifying the result.</p>
<h2>In your diet</h2>
<p>A typical portion of beef, pork or chicken contains more carnosine than a scoop of Jamivia does.</p>
<h2>Why 59 mg</h2>
<p>It is the smallest ingredient in the formula, at around half a percent of the scoop. Dr Jameel included it as a deliberate, modest addition after reading the research on it. We can't summarise that research here (see the note below), but we can tell you the exact amount, and that it sits comfortably within what an ordinary diet containing meat provides.</p>
<h2>Good to know</h2>
<p>There are no specific warnings for carnosine at this amount. The general advice on the label applies.</p>
"""),
 dict(slug="zinc", name="Zinc", colour="#EEEBE1", per="16 mg", pct=0.5, tub="480 mg",
  extra=("160%", "NRV per scoop"),
  dek="An essential mineral, provided as zinc acetate. The one ingredient in Jamivia with authorised health claims.",
  facts=[("Type", "Essential mineral"), ("Form", "Zinc acetate, a permitted form for food supplements"),
         ("Per scoop", "About 55 mg zinc acetate, giving 16 mg zinc"), ("Found in", "Meat, shellfish, dairy, bread, cereals"),
         ("NRV", "10 mg a day, so 16 mg is 160%"), ("Taste", "Not noticeable at this amount")],
  body=f"""
<h2>What it is</h2>
<p>Zinc is an essential mineral: the body can't make it, so it has to come from food. It is the one ingredient in Jamivia for which health claims have been authorised in the UK.</p>
<blockquote>{ZINC_CLAIM}</blockquote>
<h2>Where it comes from</h2>
<p>Good food sources include meat, shellfish (oysters are especially rich), dairy foods such as cheese, bread, and cereal products such as wheatgerm.</p>
<p>In Jamivia, zinc is provided as zinc acetate: zinc bound to acetate, the same compound that gives vinegar its name. It is one of the forms of zinc permitted in food supplements in the UK. About 55 mg of zinc acetate provides the 16 mg of zinc itself that we list on the label.</p>
<h2>In your diet</h2>
<p>The NHS puts adult needs at about 9.5 mg a day for men and 7 mg a day for women, and most people can get what they need from a varied diet. On food labels, zinc's Nutrient Reference Value (NRV) is 10 mg, which is why 16 mg is shown as 160% NRV.</p>
<h2>Why 16 mg</h2>
<p>It provides a meaningful amount, above the reference value, while staying well inside the NHS advice not to take more than 25 mg of zinc a day from supplements unless a doctor advises it.</p>
<h2>Good to know</h2>
<ul>
<li><b>Count your other supplements.</b> Many multivitamins contain zinc too. Together, keep the zinc from supplements to no more than 25 mg a day unless your doctor advises otherwise. Taking high amounts for a long time can lower the body's copper levels.</li>
<li><b>Some medicines and zinc don't mix at the same time.</b> Zinc can reduce how well certain antibiotics (tetracyclines and quinolones) and penicillamine are absorbed. If you take any of these, ask your pharmacist how far apart to take them.</li>
<li><b>If it makes you feel queasy,</b> take your scoop with or after food.</li>
</ul>
"""),
]

CSS = CSS_BASE + """
.hero .in{display:grid;grid-template-columns:1.3fr .7fr;gap:clamp(2rem,5vw,4rem);align-items:center}
.ring{width:min(100%,300px);justify-self:center;aspect-ratio:1}
.ring circle{fill:none}.ring .bg{stroke:rgba(238,235,225,.12)}.ring .fg{stroke-linecap:round;animation:draw 1.6s .3s var(--ease) both}
.ring text{font-family:var(--display);fill:var(--on)}
@keyframes draw{from{stroke-dasharray:0 999}}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:18px;overflow:hidden;max-width:1180px;margin:clamp(2rem,4vw,3rem) auto 0}
.stats div{background:var(--paper);padding:1.2rem 1.3rem}.stats span{display:block;font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}
.stats b{display:block;font-family:var(--display);font-weight:400;font-size:clamp(1.7rem,3vw,2.3rem);line-height:1.1;margin-top:.3rem}
.stats small{color:var(--muted);font-size:.8rem}
.wrapS{max-width:1180px;margin:auto;padding:0 max(16px,4vw)}
.facts{max-width:680px;margin:clamp(2.5rem,5vw,3.5rem) auto 0;padding:0 max(16px,4vw)}
.facts h2{font-family:var(--display);font-weight:400;font-size:clamp(1.8rem,3vw,2.3rem);margin:0 0 .8rem}
.facts dl{display:grid;grid-template-columns:9rem 1fr;margin:0;border-top:1px solid var(--line)}
.facts dt,.facts dd{margin:0;padding:.75rem 0;border-bottom:1px solid var(--line)}.facts dt{font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);padding-top:1rem}
.facts dd{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;font-size:.86rem;color:var(--ink)}
article ul{margin:0 0 1.35rem;padding-left:1.1rem;color:#26352C}article li{margin:.55rem 0}article b{font-weight:400;color:var(--ink)}
.why{max-width:680px;margin:0 auto 2.5rem;padding:0 max(16px,4vw)}
.why div{border:1px solid var(--line);border-radius:18px;padding:1.4rem 1.5rem;background:var(--paper)}
.why span{font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}.why p{margin:.5rem 0 0;font-size:.95rem;color:#26352C}
.pn{display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:1180px;margin:0 auto;padding:0 max(16px,4vw) clamp(3rem,6vw,4.5rem)}
.pn a{display:grid;gap:.3rem;text-decoration:none;border:1px solid var(--line);border-radius:18px;padding:1.3rem 1.4rem;transition:border-color .3s,background .3s}
.pn a:hover{border-color:var(--gold);background:var(--paper)}.pn a.next{text-align:right}
.pn span{font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}.pn b{font-family:var(--display);font-weight:400;font-size:1.6rem}
.grid6{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;max-width:1180px;margin:0 auto;padding:clamp(3rem,6vw,4.5rem) max(16px,4vw)}
.ic{display:grid;grid-template-rows:auto 1fr auto;gap:.9rem;text-decoration:none;background:var(--paper);border:1px solid var(--line);border-radius:22px;padding:1.6rem;min-height:250px;transition:transform .5s var(--ease),border-color .3s}
.ic:hover{transform:translateY(-3px);border-color:var(--gold)}
.ic .top{display:flex;justify-content:space-between;align-items:center}.ic .dot{width:14px;height:14px;border-radius:50%;border:1px solid rgba(0,0,0,.12)}
.ic span{font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}
.ic b{font-family:var(--display);font-weight:400;font-size:2rem;line-height:1.05}.ic p{margin:0;color:var(--muted);font-size:.92rem;line-height:1.55}
.ic .amt{font-family:var(--display);font-size:2.6rem;line-height:1}
footer a{color:inherit}
@media (max-width:900px){.hero .in{grid-template-columns:1fr}.ring{width:200px;justify-self:start}.stats{grid-template-columns:repeat(2,minmax(0,1fr));margin-left:max(16px,4vw);margin-right:max(16px,4vw)}.grid6{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:560px){.grid6{grid-template-columns:1fr}.facts dl{grid-template-columns:1fr}.facts dt{border-bottom:0;padding-bottom:0}.pn{grid-template-columns:1fr}.pn a.next{text-align:left}}
"""

HEAD = '''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title><meta name="description" content="{desc}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:type" content="article"><meta property="og:site_name" content="Jamivia"><meta property="og:image" content="https://jamivia.onrender.com/img/og-jamivia.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="../img/favicon.svg" type="image/svg+xml"><link rel="icon" href="../img/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="../img/apple-touch-icon.png"><meta name="theme-color" content="#11231A">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&family=JetBrains+Mono:wght@400&display=swap">
<style>{css}</style>{ld}</head><body>
<header class="bar"><div class="in"><a class="wm" href="../index.html">JAMIVIA</a><a class="back" href="{back}">{backtxt}</a></div></header>
'''
FOOT = '''<p class="note">For general information only, not medical advice. Food supplements should not be used as a substitute for a varied and balanced diet and a healthy lifestyle. Amounts are taken from our manufacturing specification (JMV02) and every batch is tested before release: <a href="../index.html#integrity">look up your batch</a>.</p>
<footer><div class="in">© 2026 Jamivia Ltd · Company no. 17418145 · <a href="mailto:hello@jamivia.com">hello@jamivia.com</a> · <a href="../terms.html">Terms</a> · <a href="../privacy.html">Privacy</a></div></footer>
</body></html>'''

def ring(i):
    r, C = 120, 2 * 3.14159265 * 120
    L = max(i["pct"] / 100 * C, 6)
    return f'''<svg class="ring" viewBox="0 0 300 300" aria-hidden="true"><g transform="rotate(-90 150 150)">
<circle class="bg" cx="150" cy="150" r="{r}" stroke-width="10"/><circle class="fg" cx="150" cy="150" r="{r}" stroke-width="10" stroke="{i["colour"]}" stroke-dasharray="{L:.1f} {C:.1f}"/></g>
<text x="150" y="152" text-anchor="middle" font-size="58">{i["pct"]}%</text><text x="150" y="190" text-anchor="middle" font-size="17" style="font-family:Jost;letter-spacing:.2em;fill:#AEB8AE">OF EACH SCOOP</text></svg>'''

def page(n, i):
    prev_i, next_i = ING[n - 1], ING[(n + 1) % len(ING)]
    title = f'{i["name"]} in Jamivia: what it is, where it comes from, how much · Jamivia'
    ld = '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@type": "Article", "headline": f'{i["name"]}: what it is, where it comes from, and why {i["per"]}',
        "description": i["dek"], "author": {"@type": "Organization", "name": "Jamivia Ltd"}, "publisher": {"@type": "Organization", "name": "Jamivia Ltd"}}) + '</script>'
    facts = "".join(f"<dt>{k}</dt><dd>{v}</dd>" for k, v in i["facts"])
    full = f'<p class="meta">{i["full"]}</p>' if i.get("full") else ""
    claim_note = "" if i["slug"] == "zinc" else f'<section class="why"><div><span>Why we don\'t say what it does</span><p>{WHY_NOT}</p></div></section>'
    return HEAD.format(title=html.escape(title), desc=html.escape(i["dek"]), css=CSS, ld=ld, back="index.html", backtxt="← All six ingredients") + f'''
<section class="hero"><div class="in"><div><span class="tag">Ingredient {n + 1} of 6 · by weight</span><h1><span style="display:inline-block;view-transition-name:ing-{i["slug"]}">{i["name"]}</span></h1><p class="dek">{html.escape(i["dek"])}</p>{full}</div>{ring(i)}</div></section>
<div class="stats"><div><span>Per scoop</span><b>{i["per"]}</b><small>in 11.6 g</small></div><div><span>Share of scoop</span><b>{i["pct"]}%</b><small>by weight</small></div><div><span>Per tub</span><b>{i["tub"]}</b><small>30 scoops</small></div><div><span>{i["extra"][1]}</span><b>{i["extra"][0]}</b><small>&nbsp;</small></div></div>
<section class="facts"><h2>At a glance</h2><dl>{facts}</dl></section>
<article>{i["body"]}<p><b>For everyone:</b> {GENERAL_SAFETY}</p></article>
{claim_note}
<nav class="pn" aria-label="Other ingredients"><a href="{prev_i["slug"]}.html"><span>← Previous</span><b>{prev_i["name"]}</b></a><a class="next" href="{next_i["slug"]}.html"><span>Next →</span><b>{next_i["name"]}</b></a></nav>
''' + FOOT

def index():
    cards = "".join(f'''<a class="ic" href="{i["slug"]}.html"><div class="top"><span>{n + 1} of 6</span><i class="dot" style="background:{i["colour"]}"></i></div>
<div><b><span style="display:inline-block;view-transition-name:ing-{i["slug"]}">{i["name"]}</span></b><p>{html.escape(i["dek"])}</p></div><div class="amt">{i["per"]}</div></a>''' for n, i in enumerate(ING))
    desc = "The six ingredients in Jamivia, one by one: what each is, where it comes from, and exactly how much is in every 11.6 g scoop."
    return HEAD.format(title="The six ingredients · Jamivia", desc=desc, css=CSS, ld="", back="../index.html#inside", backtxt="← The formula") + f'''
<section class="hero"><div class="in" style="grid-template-columns:1fr"><div><span class="tag">The formula, ingredient by ingredient</span><h1>Six ingredients. Nothing hidden.</h1><p class="dek">What each one is, where it comes from, and exactly how much is in every 11.6 g scoop. No proprietary blends, no fillers, no excipients.</p></div></div></section>
<section class="grid6" aria-label="Ingredients">{cards}</section>
<section class="why"><div><span>Why we don't say what they do</span><p>{WHY_NOT} The exception is zinc: <em>{ZINC_CLAIM}</em></p></div></section>
<section class="why"><div><span>Before you start</span><p>{GENERAL_SAFETY} Start with half a scoop daily, gradually increasing to one full scoop as tolerated.</p></div></section>
''' + FOOT

def main():
    OUT.mkdir(exist_ok=True)
    for n, i in enumerate(ING):
        (OUT / f'{i["slug"]}.html').write_text(page(n, i), encoding="utf-8")
    (OUT / "index.html").write_text(index(), encoding="utf-8")
    print("built", len(ING) + 1, "ingredient pages")

# guard: banned wording in body copy (zinc's authorised claim is the only exception)
BANNED = re.compile(r"\b(supports?|helps?|boost|gut|digest\w*|immun\w*|barrier|prebiotic|energy|sleep|antioxidant|anti-?ageing|recovery|heal(?!th)\w*|repair|soothe|inflamm\w*)\b", re.I)
for i in ING:
    text = (i["body"] + i["dek"]).replace(ZINC_CLAIM, "")
    hits = [m.group(0) for m in BANNED.finditer(re.sub(r"<[^>]+>", " ", text))]
    hits = [h for h in hits if not (h.lower() == "energy" and "energy drink" in text)]
    if hits: raise SystemExit(f'{i["slug"]}: check wording {hits}')
main()
