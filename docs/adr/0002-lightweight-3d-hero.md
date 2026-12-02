# Lightweight 3D Hero with graceful fallback instead of full-page WebGL

We isolate the interactive 3D scene (React Three Fiber) to the Hero section and render the rest of the page with DOM/CSS and Framer Motion, disabling or simplifying the 3D canvas on low-power viewports and `prefers-reduced-motion`. A full-page WebGL canvas would hurt mobile frame rates, text legibility, and SEO, whereas a scoped 3D focal point delivers the luxury brand aesthetic without sacrificing performance.
