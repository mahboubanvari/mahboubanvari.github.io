# Your new website

Everything here is ready to go live. No software to install, nothing to build.

---

## 1. Putting it online

Your repository is `mahboubanvari/mahboubanvari.github.io`.

1. Open the repository on GitHub.
2. Delete the old `index.html` and `style.css`.
3. Drag every file from this folder into the repository, including the `images`
   folder. GitHub will ask you to "Commit changes". Click it.
4. Wait about a minute, then reload `https://mahboubanvari.github.io`.

If something looks wrong, your old version is still in the repository history,
so nothing is lost.

**One thing to check:** your old images folder already contains the same
filenames. When you upload, GitHub will replace them. That is what you want,
because the new folder also contains `.webp` copies, which load faster.

---

## 2. Getting mahboubanvari.com

You do not need to leave GitHub. GitHub hosts the site for free and lets you
point your own address at it, also for free. You only rent the address.

### Buy the address

1. Go to `dash.cloudflare.com` and make a free account.
2. Go to **Domain Registration**, then **Register Domain**.
3. Search for `mahboubanvari.com`. If it is taken, try `mahboubanvari.art` or
   `anvari.studio`.
4. Buy it. Expect about 10 to 12 US dollars per year. That price does not go up
   at renewal, which is the reason to use Cloudflare rather than GoDaddy.

### Point it at your site

In Cloudflare, open your new domain and go to **DNS**. Add these five records.

| Type | Name | Content |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | mahboubanvari.github.io |

If Cloudflare shows an orange cloud icon next to a record, click it so it turns
grey. Orange means Cloudflare sits in front of your site, which can conflict
with GitHub's security certificate.

### Tell GitHub about it

1. In your repository, go to **Settings**, then **Pages**.
2. Under **Custom domain**, type `mahboubanvari.com` and press Save.
3. Wait. It can take up to 24 hours, though it is usually much faster.
4. When the tick box for **Enforce HTTPS** stops being greyed out, tick it.
   This is what puts the padlock in the address bar.

### Last step

Open `sitemap.xml` and `robots.txt` in your repository and change
`https://mahboubanvari.github.io` to `https://mahboubanvari.com`.

In every `.html` file, do the same. On GitHub you can edit a file by clicking
it, then clicking the pencil icon. The address appears near the top of each
file, in the lines beginning with `<link rel="canonical"` and `<meta property="og:`.

---

## 3. Adding a new painting later

Each painting now has three files in the `images` folder. You only strictly
need the first one.

| File | Used for | If it is missing |
|---|---|---|
| `recent6.jpg` | Backup copy | The painting will not show at all |
| `recent6.webp` | The grid on the collection page | Falls back to the `.jpg`, still works |
| `recent6-lg.webp` | The large viewer when someone clicks | Falls back to the `.jpg`, still works |

So if you just drop in `recent6.jpg` and edit the HTML, everything works. The
other two only make it load faster.

To add the painting:

1. Put the photo in the `images` folder, named `recent6.jpg`.
2. Open `recent-works.html`.
3. Find the block for an existing painting. It starts with `<figure class="work">`
   and ends with `</figure>`.
4. Copy that whole block, paste it directly underneath, and change the title,
   the year, the size, the medium, and every place the filename appears.

The `width` and `height` numbers in the image tag should match the real pixel
size of your photo. They stop the page jumping about while it loads. Right-click
the file and choose Get Info on a Mac, or Properties on Windows, to see them.

---

## 3a. Sending images to me in future

Image files uploaded into a chat get resized and padded before I see them. Your
2622 x 3611 drawing arrived as 952 x 1288 with a white strip added to the right
edge. That is why I thought your photographs had white borders. They never did.

To send images without that happening, put them in a folder, right-click the
folder and choose Compress, then upload the resulting `.zip`. Zip files are not
treated as images, so they arrive byte for byte identical.

---

## 3b. About your photographs

Your originals are excellent. They run from 1464 to 5948 pixels on the long
edge, which is far more than the site needs. The three files in `images` are all
generated from them:

- the grid copy is 1000 px, which covers a Retina screen at the size the grid shows
- the viewer copy is 2000 px, which covers a 16-inch laptop at full Retina density
- the JPEG fallback is 1600 px

Keep the full-resolution originals somewhere safe. They are also preserved in
your GitHub history, in the commit dated 12 September 2025.

---

## 4. One thing I could not decide for you

Your painting dimensions are written in two different orders. Some read height
first, some read width first. For example *Silent Arrangement* is labelled
"20 x 40 in" and the photo is wider than it is tall, while *Light vs. Shadow*
is labelled "24 x 30 in" and the photo is taller than it is wide.

Galleries and museums write height first, then width. I kept your numbers
exactly as you had them and did not guess. When you have checked them against
the actual canvases, tell me and I will correct them everywhere at once.

---

## 5. What each file does

| File | What it is |
|---|---|
| `index.html` | The first page, with the four collections |
| `recent-works.html`, `residential-complex.html`, `past-works.html`, `drawings.html` | One page per collection |
| `statement.html`, `cv.html`, `contact.html` | The three text pages |
| `404.html` | Shown if someone follows a broken link |
| `style.css` | All the design. Colours and sizes are at the very top |
| `site.js` | Two things only: the phone menu, and the image viewer |
| `favicon.svg` | The small icon in the browser tab |
| `robots.txt`, `sitemap.xml` | Help Google find your pages |
| `images/` | Your paintings, as `.jpg` and as faster `.webp` |

To change a colour, open `style.css` and edit the block at the top marked
`1. Tokens`. Every colour on the site comes from those six values.
