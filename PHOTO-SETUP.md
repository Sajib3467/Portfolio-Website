# 📸 How to Add Your Photo to the Portfolio

## Steps to add your profile picture:

### 1. Prepare your photo:
- Use a high-quality image (at least 300x300 pixels)
- Square aspect ratio works best
- Supported formats: JPG, PNG, WebP
- Recommended size: under 1MB for fast loading

### 2. Add the photo to your project:
```bash
# Copy your photo to the public/images folder
cp /path/to/your/photo.jpg public/images/your-photo.jpg
```

### 3. Update the Hero component:
In `src/components/Hero.js`, find this line:
```javascript
src="/images/your-photo.jpg" 
```

Replace `your-photo.jpg` with your actual filename:
```javascript
src="/images/sajib-profile.jpg" 
```

### 4. Example file names:
- `public/images/profile.jpg`
- `public/images/sajib.png` 
- `public/images/developer-photo.jpg`

### 5. If no photo is added:
The portfolio will automatically show a placeholder with your initials ('<S/>').

## 🎨 Photo will have these effects:
- ✨ Circular crop with glowing border
- 🌈 Animated rainbow glow around the photo
- 🚀 Hover effect with scaling animation
- 💫 Floating tech icons around the image

## 📱 Responsive design:
Your photo will look great on all devices - desktop, tablet, and mobile!

---

**Current status:** Ready to add your photo! Just copy it to `public/images/` and update the filename in Hero.js