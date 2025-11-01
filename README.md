# 3D Interactive Website

A stunning, interactive 3D website built with Three.js featuring animated geometric shapes, particle effects, and responsive mouse interactions.

## Features

- **3D Graphics**: Animated torus knot and icosahedron with dynamic materials
- **Particle System**: 1000+ floating particles for visual depth
- **Interactive Controls**: Mouse-responsive camera movement
- **Dynamic Lighting**: Multiple colored point lights that animate around the scene
- **Responsive Design**: Mobile-friendly layout with optimized performance
- **Modern UI**: Clean typography with gradient effects and smooth animations

## Technologies

- HTML5
- CSS3 (with custom properties and animations)
- JavaScript (ES6+)
- Three.js (r128) - 3D graphics library
- Google Fonts (Inter & Space Grotesk)

## File Structure

```
/vercel/sandbox/
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive design
├── script.js       # Three.js scene and interactions
├── package.json    # Project metadata
└── README.md       # Documentation
```

## How to View

### Option 1: Direct File Opening
Simply open `index.html` in a modern web browser (Chrome, Firefox, Safari, Edge).

### Option 2: Local Server
For the best experience, serve the files through a local web server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (if you have http-server installed)
npx http-server -p 8000
```

Then navigate to `http://localhost:8000` in your browser.

## Interactions

- **Mouse Movement**: Move your mouse to control the camera position
- **Scroll**: Scroll to see vertical movement effects
- **Card Hover**: Hover over info cards to see color changes in the 3D object

## Browser Compatibility

Works best in modern browsers with WebGL support:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

The website includes performance optimizations:
- Reduced particle size on mobile devices
- Pixel ratio capping for high-DPI displays
- Efficient animation loop using requestAnimationFrame
- Responsive design with CSS media queries

## Customization

You can easily customize:
- Colors: Edit CSS custom properties in `styles.css`
- 3D Objects: Modify geometries and materials in `script.js`
- Animations: Adjust rotation speeds and movement patterns
- Lighting: Change point light colors and positions

## License

MIT License - Feel free to use and modify as needed.
