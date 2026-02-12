# Medstocksy

Professional medical inventory and stock management platform designed to streamline healthcare supply chain operations.

## 🎯 Overview

Medstocksy is a comprehensive solution for managing medical supplies, inventory, and stock levels across healthcare facilities. Built with modern web technologies, it provides an intuitive interface for tracking, organizing, and optimizing medical inventory management.

## ✨ Key Features

- **Inventory Management** - Real-time tracking of medical supplies and equipment
- **Dashboard** - Comprehensive overview of stock levels and key metrics
- **Responsive Design** - Mobile-friendly interface accessible from any device
- **Search Engine Optimized** - Built with SEO best practices for maximum visibility
- **Progressive Web App** - Installable web app with offline capabilities
- **Multi-page Support** - Dedicated sections for About, Contact, Privacy, Terms, and Cancellation policies

## 📁 Project Structure

```
Medstocksy_landing/
├── dashboard/                  # Main dashboard application
│   ├── index.html             # Dashboard entry point
│   └── pages/                 # Additional pages
│       ├── about.html         # About page
│       ├── contact.html       # Contact page
│       ├── privacy.html       # Privacy policy
│       ├── terms.html         # Terms of service
│       └── cancellation.html   # Cancellation policy
├── manifest.json              # PWA manifest configuration
├── package.json               # Node.js dependencies and scripts
├── robots.txt                 # Search engine crawler instructions
├── sitemap.xml                # XML sitemap for SEO
├── vercel.json                # Vercel deployment configuration
├── SEO-GUIDE.md               # SEO documentation and guidelines
└── README.md                  # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 14+ or higher
- npm or yarn package manager
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Medstocksy_landing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000` (or your configured port)

## 📖 Usage

### Accessing the Dashboard
- Open `dashboard/index.html` to access the main dashboard
- Navigate through dedicated pages using the navigation menu

### Adding New Pages
1. Create a new HTML file in `dashboard/pages/`
2. Update the navigation menu in the main dashboard
3. Add appropriate links to the sitemap

### SEO Configuration
Refer to [SEO-GUIDE.md](SEO-GUIDE.md) for detailed guidelines on optimizing content for search engines.

## 🌐 Deployment

### Vercel Deployment
This project is configured for Vercel deployment. See `vercel.json` for configuration details.

```bash
npm install -g vercel
vercel
```

### Manual Deployment
1. Build the project for production
2. Deploy the contents to your hosting provider
3. Configure domain and SSL/TLS settings
4. Test all pages and functionality

## 📋 Configuration Files

- **`manifest.json`** - Progressive Web App manifest with app metadata and icons
- **`package.json`** - Project dependencies and scripts
- **`vercel.json`** - Vercel-specific build and deployment settings
- **`robots.txt`** - Search engine crawler instructions
- **`sitemap.xml`** - XML sitemap for improved SEO

## 🔒 Privacy & Legal

- [Privacy Policy](dashboard/pages/privacy.html)
- [Terms of Service](dashboard/pages/terms.html)
- [Cancellation Policy](dashboard/pages/cancellation.html)
- [About Us](dashboard/pages/about.html)

## 🤝 Support

For support, feature requests, or bug reports, please:

1. Check the [Contact Page](dashboard/pages/contact.html)
2. Create an issue in the repository
3. Email: support@medstocksy.com

## 📝 License

This project is proprietary software. All rights reserved © Medstocksy.

## 🙋 Contributing

We welcome contributions from the community. Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 👥 About Medstocksy

Medstocksy is committed to revolutionizing healthcare supply chain management through innovative technology and user-centric design. Our mission is to help healthcare providers optimize their inventory operations, reduce costs, and ensure critical supplies are always available.

---

**Last Updated:** February 2026  
**Status:** Active Development

For more information, visit our [About Page](dashboard/pages/about.html) or [Contact Us](dashboard/pages/contact.html).
