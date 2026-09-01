# -*- coding: utf-8 -*-
import json, re, io
M = json.load(open("seo-audit/meta.json", encoding="utf-8"))
D = "https://auraroots.in"
BIZ = D + "/#business"; SITE = D + "/#website"
def url(s): return D + "/" if s == "index" else f"{D}/{s}"

# Treatment lists preserved from the existing per-page ItemList blocks
def grab_itemlist(slug):
    s = io.open(slug + ".html", encoding="utf-8").read()
    for blk in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try: d = json.loads(blk)
        except Exception: continue
        if isinstance(d, dict) and d.get("@type") == "ItemList":
            return [li["item"] for li in d["itemListElement"]]
    return []

# Real, visible offer prices (INR) from the offers sections
OFFERS = {
 "roots": [("Dandruff Treatment",1500),("Ayurvedic Hair Spa",1500),
           ("One Day Rejuvenation",4500),("Ayurvedic Facial",1500)],
 "radiance": [("Carbon Peel",3000),("Dandruff Peel",3500),
              ("Hydra Facial",3500),("PRP + Microneedling (Face)",4000)],
}
CRUMB = {"about":"About Us","roots":"Ayurveda Treatments","radiance":"Advanced Cosmetology",
         "medifacial":"Medifacials & Skin Rituals","gallery":"Gallery","contact":"Contact",
         "privacy-policy":"Privacy Policy","terms-of-use":"Terms of Use"}
PAGETYPE = {"about":"AboutPage","contact":"ContactPage","gallery":"ImageGallery",
            "index":"WebPage","roots":"WebPage","radiance":"WebPage",
            "medifacial":"WebPage","privacy-policy":"WebPage","terms-of-use":"WebPage"}

BUSINESS = {
 "@type": ["MedicalBusiness","LocalBusiness","HealthAndBeautyBusiness"],
 "@id": BIZ,
 "name": "Aura Roots & Radiance",
 "alternateName": "Aura Clinic",
 "description": "An integrative wellness clinic offering authentic Kerala Ayurveda therapies and advanced aesthetic cosmetology, guided by Prakriti-based personalization.",
 "url": D + "/",
 "logo": {"@type":"ImageObject","url": D + "/assets/images/logo-512.png","width":512,"height":512},
 "image": D + "/assets/opengraph/preview.png",
 "telephone": ["+91-97455-07050","+91-80756-97564"],
 "email": "info@auraroots.in",
 "priceRange": "₹₹-₹₹₹",
 "currenciesAccepted": "INR",
 "address": {"@type":"PostalAddress","streetAddress":"1st Floor, Cherumadam Building, West Fort",
             "addressLocality":"Mavelikara","addressRegion":"Kerala",
             "postalCode":"690101","addressCountry":"IN"},
 "geo": {"@type":"GeoCoordinates","latitude":"9.2600","longitude":"76.5500"},
 "openingHoursSpecification": [{"@type":"OpeningHoursSpecification",
   "dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
   "opens":"10:00","closes":"18:00"}],
 "sameAs": ["https://www.instagram.com/aura_roots_and_radiance/",
            "https://www.facebook.com/aurarootsandradiance/"],
 "medicalSpecialty": ["Dermatology","AlternativeMedicine"],
 "areaServed": {"@type":"AdministrativeArea","name":"Alappuzha District, Kerala"},
 "contactPoint": {"@type":"ContactPoint","telephone":"+91-97455-07050",
   "contactType":"reservations","email":"info@auraroots.in",
   "areaServed":"IN","availableLanguage":["en","ml"]},
}

for slug, meta in M.items():
    f = slug + ".html"
    s = io.open(f, encoding="utf-8").read()
    u = url(slug)
    graph = []

    graph.append({"@type":"WebSite","@id":SITE,"url":D+"/","name":"Aura Roots & Radiance",
                  "inLanguage":"en-IN","publisher":{"@id":BIZ}})
    if slug == "index":
        graph.append(BUSINESS)

    page = {"@type":PAGETYPE[slug],"@id":u+"#webpage","url":u,
            "name":meta["title"],"description":meta["desc"],
            "isPartOf":{"@id":SITE},"inLanguage":"en-IN","about":{"@id":BIZ},
            "primaryImageOfPage":{"@type":"ImageObject","url":D+"/assets/opengraph/preview.png"}}
    graph.append(page)

    if slug != "index":
        graph.append({"@type":"BreadcrumbList","@id":u+"#breadcrumb","itemListElement":[
            {"@type":"ListItem","position":1,"name":"Home","item":D+"/"},
            {"@type":"ListItem","position":2,"name":CRUMB[slug],"item":u}]})
        page["breadcrumb"] = {"@id":u+"#breadcrumb"}

    items = grab_itemlist(slug)
    if items:
        cat = {"@type":"OfferCatalog","name":meta["ogtitle"],
               "itemListElement":[{"@type":"Offer","itemOffered":it} for it in items]}
        svc = {"@type":"Service","@id":u+"#service",
               "name":meta["ogtitle"],"description":meta["desc"],
               "serviceType":"Ayurveda and cosmetology treatments",
               "provider":{"@id":BIZ},
               "areaServed":{"@type":"AdministrativeArea","name":"Alappuzha District, Kerala"},
               "hasOfferCatalog":cat}
        if slug in OFFERS:
            svc["offers"] = [{"@type":"Offer","name":n,"price":str(p),"priceCurrency":"INR",
                              "availability":"https://schema.org/InStock","url":u+"#offers"}
                             for n,p in OFFERS[slug]]
        graph.append(svc)
        page["mainEntity"] = {"@id":u+"#service"}

    blob = json.dumps({"@context":"https://schema.org","@graph":graph},
                      indent=4, ensure_ascii=False)
    # remove every existing ld+json block, then insert the single graph
    s = re.sub(r'[ \t]*(?:<!--[^\n]*-->\s*\n[ \t]*)?<script type="application/ld\+json">.*?</script>\s*\n',
               '', s, flags=re.S)
    tag = '\n    <script type="application/ld+json">\n' + blob + '\n    </script>\n'
    s = re.sub(r'(<link rel="stylesheet" href="assets/css/main\.css">\n)', r'\1' + tag, s, count=1)
    io.open(f, "w", encoding="utf-8", newline="\n").write(s)
    print(f"{f:20} @graph nodes: {len(graph)} -> {[g['@type'] if isinstance(g['@type'],str) else g['@type'][0] for g in graph]}")
