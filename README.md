# Uphumane Constructions — Static Website

A responsive HTML, CSS and vanilla JavaScript website. No database, backend or paid API is required.

## Preview locally
Open `index.html` in a browser, or run a local static server from this folder (for example, `python -m http.server 8000`) and visit `http://localhost:8000`.

## Replace the hero background video
1. Add your licensed MP4 video to `assets/videos/`.
2. Name it `hero-video.mp4` (or update the `<source>` in `index.html`).
3. Use a compressed 1920×1080 MP4 where possible. The video is muted, autoplaying, looping and uses `playsinline`.
4. If the video cannot load, the hero uses `assets/images/hero-fallback.jpg`.

## Add actual company project photos
1. Put your project photos in `assets/images/projects/`.
2. In `index.html`, replace the sample image URLs in the `project-slide` elements with relative paths, for example `assets/images/projects/your-project-01.jpg`.
3. Update each image's `alt`, `data-title`, category and caption.
4. Remove the `SAMPLE IMAGE` label only after replacing the image with a verified Uphumane Constructions project.
5. The current gallery clearly labels sample images so they are not misrepresented as completed company projects.

## Replace service / about images
Update the image URLs in `index.html` for the About section and project cards. Use optimised WebP/JPEG files and descriptive alt text.

## Update contact and social details
Search `index.html` for `27783261260`, `078 326 1260`, and `MKGgroup@gmail.com` to update the phone and email. Replace the Facebook and TikTok search links with the company's official profile URLs when available. The enquiry form opens WhatsApp with a pre-filled message; it does not send data to a server.

## Logo
The supplied logo is included at `assets/logo/uphumane-logo.png`. It was converted to PNG with a transparent background for website use.

## Deploy
Upload the contents of this folder to any static host, such as GitHub Pages, Cloudflare Pages, Netlify or Render Static Site. Set the publish/root directory to this project folder. No build command is needed.

## Notes
- Google Fonts and sample photography are loaded from external URLs; internet access is required for those resources.
- Replace sample photography with company-owned/licensed images before launch.
- Add a real company location, official social URLs and any required business/legal details before publishing.
