# Unique Vision English Medium School, Redesigned Website, version 6

**Live site:** https://uniquevisionems.org/
**Built:** 26 November 2026, from v5, following the v6 changes list and the new uniform photos Shriraj gave on 24 and 26 November 2026. Change 7, facility photos, was skipped on Shriraj's word, 26 November 2026, so no facility photos were added.
**This folder is the complete new site.** Nothing here changes the old repo
until you upload it (see "How to go live" below).

## What changed in v6

1. **Header logo, full rocket-on-books.** The header now uses the entire rocket-on-books logo, backgroundless, with the sun rays, the book at the bottom and the "Enlightening souls through education" arc text intact. It replaces the cropped rocket mark. Source: the school logo PDF, page 1.
2. **Rocket favicon and tab name.** The favicon is now the rocket logo, 192x192 png at the site root, and the home page tab reads "Unique Vision EMS". A WebSite JSON-LD block was added on the home page with name "Unique Vision EMS" and alternateName "Unique Vision English Medium School". Local SEO wording was added where it fits naturally: English medium school in Chinchwad, Pune, kindergarten and primary school in Chinchwad, near Akurdi, Pimpri-Chinchwad. Google Business Profile work was not done in this build, and the Maps hours question is still open.
3. **New hero banner everywhere.** The new admissions banner for 2027-28 replaces the old banner on the home page, on About, and as the og:image on all pages. On the home page it is now a small centred tab below the school building photo, not a full-width hero.
4. **School building photo first on the home page.** The straight front photo of the school building is first, inside a framed navy card, fully visible on PC and phone, zoomed out, with the caption "Unique Vision English Medium School, Chinchwad, Pune". The banner tab sits below it.
5. **New uniform photos.** 18 old light-blue uniform gallery photos were replaced with the new uniform photos Shriraj provided: 12 on Activities, 1 on Sports, 5 on Unique Vision Kids. The Kumarika Poojan photo on Kids is now a Janmashtami Celebration photo, with its caption and alt text changed. All other gallery photos are unchanged.
6. **Desktop footer.** Tighter padding and gaps, balanced columns, and the timings on two separate lines, so nothing wraps. The mobile footer is unchanged.
7. **Enquiry form buttons.** The Send by email and Send on WhatsApp buttons are now a flex row with a 12px gap, so they stack cleanly on a phone with no overlap.
8. **Plus code removed.** "(Plus code JQJF+J7 Pune)" is gone from Admissions. The Google Maps link is unchanged.
9. **Timings wording, everywhere.** All 11 places now read "School hours: 8:40 am to 3:15 pm" and "Office hours: 9 am to 4 pm", on two lines where space allows.
10. **Change 7 skipped.** No facility photos were added, on Shriraj's word, 26 November 2026.


## What changed in v5 (kept for history)

1. **Address, everywhere.** "Walhekarwadi Road" is removed from the whole site,
   including the banner. The address is now "Chinchwade Nagar, Chinchwad, Pune,
   Maharashtra, India. Pincode 411033" on every page, in the footer, in the
   contact sections, in the JSON-LD, and in the admissions banner. Google's own
   Maps listing still shows the road name, that is Google's listing, not our site.
2. **Header, rocket plus real school name.** The header shows the rocket emblem
   next to the real school logo, cut from the wide logo image the user gave, with
   the circle cropped out and the white background removed, so only the school
   name "Unique Vision, English Medium School" sits next to the rocket. No HTML
   name text. The header fits on one line on desktop, with WhatsApp and Call
   together on the same line. On a phone the logo is on line 1 and WhatsApp plus
   Call are together on line 2 with the menu button.
3. **Announcement strip, now a running marquee below the header.** One line,
   scrolling, with "Important" in red. Same text: "Important: Admissions open
   for academic year 2027-28. Please contact the admin office on +91 77418 62929
   or uniquevisionems@gmail.com for more information."
4. **About page.** The hero now uses the actual admissions banner again, not the
   empty classroom photo, shown full and clean with no badge, float card, tilt or
   cropping. The eyebrow is the transparent circle logo, and the description is
   longer: founded in 2007 by the late Mr. Gajanan P. Chinchwade, managed by the
   Pawana Education Social Trust, State Board affiliated, CBSE-based curriculum
   with CBSE books till Std 8, Nursery to Std 10.
5. **Colour scheme D, cream and green.** Warm cream background #F2F7F0, deep navy
   #0F2A44, green #1E7A3C as the one accent, chosen by the user from four
   examples. The banner itself is unchanged, orange, navy and cream.
6. **Enquiry form, two ways to send.** "Send by email" opens the parent's email
   app with a mail to uniquevisionems@gmail.com. "Send on WhatsApp" opens
   WhatsApp with the whole enquiry prefilled to +91 7741862929. A fully automatic
   form to WhatsApp (Firebase plus Twilio) needs a Firebase project, a Twilio
   account, a WhatsApp Business number, template approval and per-message cost,
   so it is not part of this build.
7. **No horizontal overflow.** Checked at 390, 768, 1024 and 1280 px wide: page
   width equals screen width everywhere. The marquee text is wide by design and
   is clipped inside its own strip.

## What stayed from v4

- Home page hero, v5: the admissions banner only, with no HTML hero text, tagline
  "Committed to Excellence in Education" below it, "Since 2007". In v6 the home page
  shows the school building photo first, with the banner as a small tab below it.
- Timings, v5 wording, superseded in v6: students 8:40 am to 3:15 pm, admin office 9 am to 4 pm.
  V6 wording, everywhere: School hours: 8:40 am to 3:15 pm, Office hours: 9 am to 4 pm.
- "Student" everywhere instead of "child", except the "Unique Vision Kids" page
  name, Children's Day, and gallery file names.
- Teachmint X section with two photos and no external link. Ratings strip with
  yellow stars, 4.1 out of 5, 53 reviews, direct links to the school's own
  JustDial page and to Google Maps.
- Admissions and Contact merged into admissions.html. Step 2 notes the mandatory
  cognitive test. Kids page for Nursery, LKG and UKG with Panchakosha and
  NEP 2020.
- No long dash characters anywhere, only commas, full stops and hyphens.
- State Board affiliated, CBSE-based curriculum with CBSE books till Std 8.
  The school is not presented as CBSE affiliated.

## Known limits, please read

- The form works by mailto and WhatsApp. It does not send silently on its own,
  there is no server and no Formspree ID in this build.
- The header logo artwork reads "Unique" with a pen-nib "i". That is how the
  school's own logo is drawn. The correct spelling is used in titles, hidden
  headings, JSON-LD and all body copy.
- The Teachmint app photo is a laptop, not a phone screenshot. It is captioned
  as the Connected Classroom App.
- The banner photo was upscaled from 2666x1500 to 1920x1080 for the web version,
  so it is not native 4K. The text on it was drawn fresh at 4K, so the text is sharp.

## How to go live

1. Unzip this file on your computer first. Do not upload the zip itself.
2. On GitHub, open the Unique-Vision29.github.io repo, main branch.
3. Delete the old files: css, js, images, and the old page files
   (index.html, about.html, activities.html, sports.html, kids.html,
   admissions.html, contact.html and any other old pages). Keep the CNAME file.
4. Upload all the files from this folder in their place.
5. Wait 1 to 3 minutes for GitHub Pages to deploy, then open
   https://uniquevisionems.org/ and check the home, about and admissions pages.

## Cloudflare, not done yet

Cloudflare free is the right call, but the order matters: add the site to
Cloudflare first, keep all DNS records DNS-only (grey cloud) so GitHub can
validate the domain and renew its certificate, change the GoDaddy nameservers
to the two Cloudflare nameservers, wait for Active, confirm GitHub Pages still
says DNS check successful and Enforce HTTPS is ticked, and only then flip the
records to Proxied with SSL/TLS set to Full (Strict), never Flexible. Nothing
in this site's code needs to change for Cloudflare.
