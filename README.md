# Crafty Vbear Editable Website

## Open the website
1. Extract the ZIP file.
2. Open `index.html` in your browser.

## Add your product pictures
1. Put your photo inside: `assets/images/`
2. Recommended format: JPG, PNG, or WebP.
3. Recommended size: at least 1200 × 900 px, landscape.
4. Open `script.js` in Notepad, VS Code, or any text editor.
5. Find the `products` list.
6. Replace the sample image path:

   `image: "assets/images/bags.svg"`

   with your file name, for example:

   `image: "assets/images/pink-tulip-bag.jpg"`

7. Save `script.js`, then refresh `index.html`.

Important:
- File names must match exactly.
- Avoid spaces. Use names like `pink-tulip-bag.jpg`.
- Keep the quotation marks and comma.

## Edit product names, prices, and descriptions
In `script.js`, edit:

- `name: "Cozy Mini Tote"`
- `price: "₱000"`
- `description: "..."`

Valid categories:
- `bags`
- `accessories`
- `hats`
- `clothes`
- `flowers`

To add another product, copy one full product block, paste it before the closing `];`, and change the details.

## Set up the order form
Open `script.js` and replace:

`const BUSINESS_EMAIL = "your-email@example.com";`

with your real email, for example:

`const BUSINESS_EMAIL = "craftyvbear@gmail.com";`

The form uses the visitor's default email app. It prepares all order information in a new email.

## Edit About Us, FAQs, testimonials, and contact details
Open `index.html`.

Search for:
- `About Us`
- `Kind Words`
- `Frequently Asked Questions`
- `Contact Us`

Change the text directly, then save.

Also replace:
- `your-email@example.com`
- `@craftyvbear`
- Facebook and social media links written as `href="#"`

## Change colors
Open `styles.css`.
At the very top, edit the color values inside `:root`.

Example:
`--rose: #c98d91;`

## Edit the logo
The logo is `logo.svg`. It can be edited using:
- Figma
- Adobe Illustrator
- Inkscape
- A text editor for color changes

The logo already has a transparent background.

## Publish for free with GitHub Pages
1. Create a new GitHub repository.
2. Upload everything inside the extracted folder.
3. Open repository Settings.
4. Go to Pages.
5. Under Build and deployment, choose “Deploy from a branch.”
6. Choose `main` and `/root`.
7. Save.
8. GitHub will provide your website link.

Keep `index.html` in the top level of the repository.
