# 🖼️ Image Compressor & Resizer

A modern, fast, and privacy-focused web application for compressing and resizing images. Built with Next.js 15, TypeScript, and Tailwind CSS.

![Image Compressor](https://img.shields.io/badge/Next.js-15.5.6-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- 🔒 **100% Client-Side Processing** - Your images never leave your device
- 🎨 **Modern UI/UX** - Beautiful, responsive design with dark mode support
- 📱 **Mobile Friendly** - Works perfectly on all devices
- ⚡ **Fast & Efficient** - Powered by browser-image-compression library
- 🎛️ **Customizable Settings** - Adjust file size, dimensions, and quality
- 📊 **Before/After Comparison** - See exactly how much space you saved
- 🎯 **Multiple Formats** - Supports JPEG, PNG, WebP, and more
- 🚀 **No Registration** - Free to use, no signup required

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd image-compressor
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) (or the port shown in your terminal)

## 🎯 How to Use

### 1. Upload an Image
- **Drag & Drop**: Simply drag an image file onto the upload area
- **Click to Browse**: Click the upload area to select a file from your device

### 2. Adjust Settings
- **Max File Size**: Set the target file size (0.1MB - 5MB)
- **Max Dimensions**: Choose maximum width/height (100px - 4000px)
- **Quality**: Adjust compression quality (10% - 100%)

### 3. Compress
- Click the "Compress Image" button
- Watch the progress bar as your image is processed
- View the before/after comparison

### 4. Download
- Click the "Download" button to save your compressed image
- The file will be saved with a "compressed_" prefix

## 🛠️ Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Image Processing**: [browser-image-compression](https://github.com/Donaldcwl/browser-image-compression)
- **Package Manager**: [pnpm](https://pnpm.io/)
- **Linting**: [Biome](https://biomejs.dev/)

## 📁 Project Structure

```
image-compressor/
├── src/
│   └── app/
│       ├── globals.css          # Global styles
│       ├── layout.tsx           # Root layout component
│       └── page.tsx             # Main image compressor component
├── public/                      # Static assets
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

## 🎨 Customization

### Styling
The app uses Tailwind CSS for styling. You can customize the appearance by modifying:
- `src/app/globals.css` - Global styles and CSS variables
- Component classes in `src/app/page.tsx`

### Compression Settings
Default compression settings can be modified in the `settings` state object:

```typescript
const [settings, setSettings] = useState({
  maxSizeMB: 1,           // Maximum file size in MB
  maxWidthOrHeight: 1920, // Maximum width or height in pixels
  useWebWorker: true,     // Use web worker for processing
  quality: 0.8,          // Compression quality (0.1 - 1.0)
});
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with zero configuration

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

### Build for Production
```bash
pnpm build
pnpm start
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Setup
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [browser-image-compression](https://github.com/Donaldcwl/browser-image-compression) - The amazing library that powers the image compression
- [Next.js](https://nextjs.org/) - The React framework for production
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Vercel](https://vercel.com/) - For hosting and deployment

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the [Next.js documentation](https://nextjs.org/docs)
- Review the [browser-image-compression documentation](https://github.com/Donaldcwl/browser-image-compression)

---

**Made with ❤️ for the community**