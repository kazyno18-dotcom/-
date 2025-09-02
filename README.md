# 株式会社旅助 (Tabisuke Travel) - Website

A professional website for Tabisuke Travel Co., Ltd., a specialized travel agency based in Beppu, Oita Prefecture, Japan, focusing on event-specific tours and day bus trips.

## 🌟 Live Website

**Access the website here:** https://8000-i7w6gnhjmrae9rfsrpd6s-6532622b.e2b.dev/

## 📋 Company Information

- **Company Name:** 株式会社旅助 (Tabisuke Travel Co., Ltd.)
- **Registration:** Oita Prefecture Governor Registration Travel Business No. 2-195
- **Address:** 〒874-0910 大分県別府市石垣西5丁目1-33
- **Corporate Number:** 8320001011709
- **Business Hours:** Weekdays 10:00-17:30 (Closed on weekends and holidays)

## 🚌 Specializations

- **Event-focused Tours:** Specialized in unique event tours that major travel companies don't offer
- **Fireworks Festival Tours:** Huis Ten Bosch fireworks festival bus tours (Most popular)
- **Art Events:** BEPPU PROJECT art exhibition cultural experience tours
- **Regional Tours:** Local exploration tours of Beppu and Kunisaki Peninsula
- **Custom Travel:** Personalized travel planning and arrangements

## 🎯 Key Features of the Website

### Modern Design Elements
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices
- **Smooth Animations:** Intersection Observer API for fade-in effects
- **Parallax Effects:** Enhanced visual experience with background parallax scrolling
- **Dynamic Header:** Auto-hide/show navigation based on scroll direction
- **Glass Morphism:** Modern backdrop-filter effects for cards and overlays

### Technical Features
- **Pure HTML/CSS/JavaScript:** No external dependencies
- **SEO Optimized:** Proper meta tags, semantic HTML structure
- **Accessibility:** Proper heading hierarchy, alt tags, keyboard navigation
- **Japanese Typography:** Optimized font stack for Japanese text rendering
- **Performance Optimized:** Efficient CSS animations and JavaScript

### Content Sections
1. **Hero Section:** Compelling introduction with call-to-action
2. **Featured Tours:** Showcase of specialized tour offerings
3. **About Section:** Company values and unique selling propositions
4. **Company Info:** Detailed business information and certifications
5. **Contact Section:** Multiple contact methods with clear information
6. **Footer:** Comprehensive business details and service listings

## 🛠 Technical Setup

### Local Development
```bash
# Navigate to project directory
cd /home/user/webapp

# Start the HTTP server using supervisor
supervisord -c supervisord.conf

# Check service status
supervisorctl -c supervisord.conf status

# View logs
cat server.log
```

### File Structure
```
/home/user/webapp/
├── index.html              # Main website file
├── server.py              # Python HTTP server
├── supervisord.conf       # Supervisor daemon configuration
├── server.log            # Server access logs
├── server_error.log      # Server error logs
├── supervisord.log       # Supervisor daemon logs
└── README.md             # This documentation
```

### Server Management
```bash
# Start services
supervisord -c supervisord.conf

# Check status
supervisorctl -c supervisord.conf status

# Restart web service
supervisorctl -c supervisord.conf restart tabisuke_web

# Stop services
supervisorctl -c supervisord.conf stop all

# Stop supervisor
supervisorctl -c supervisord.conf shutdown
```

## 🎨 Design Philosophy

### Visual Identity
- **Color Scheme:** Professional blue gradient (#3498db, #2980b9) with accent red (#e74c3c)
- **Typography:** Japanese-optimized font stack with fallbacks
- **Layout:** Grid-based responsive design with proper spacing
- **Imagery:** High-quality travel and nature photography from Unsplash

### User Experience
- **Navigation:** Smooth scroll to sections with offset for fixed header
- **Interactivity:** Hover effects, transitions, and micro-animations
- **Accessibility:** Keyboard navigation and screen reader friendly
- **Performance:** Optimized images and efficient animations

## 📱 Responsive Breakpoints

- **Desktop:** 1024px and above - Full feature set with parallax effects
- **Tablet:** 768px - 1023px - Adapted grid layouts, reduced animations
- **Mobile:** 767px and below - Single column layout, optimized touch targets

## 🚀 Performance Features

- **Optimized Images:** WebP format with fallbacks, proper sizing
- **Efficient CSS:** Minimal redundancy, optimized selectors
- **JavaScript:** Throttled scroll events, requestAnimationFrame usage
- **Caching:** Browser caching headers for static assets

## 📞 Contact Integration

The website provides multiple contact methods:
- **Phone Support:** During business hours with detailed information
- **LINE Official Account:** 24/7 message reception with rich media support
- **Clear Messaging:** Emphasis on personalized service and consultation

## 🏆 Business Differentiators

1. **Specialized Focus:** Event-specific tours vs. generic travel packages
2. **Local Expertise:** Deep knowledge of Oita Prefecture and Beppu region
3. **Personalized Service:** Small group sizes with individual attention
4. **Legal Compliance:** Proper travel business registration and certifications
5. **Unique Experiences:** Access to special events and exclusive arrangements

## 📈 SEO & Marketing Features

- **Meta Optimization:** Comprehensive meta descriptions and titles
- **Structured Content:** Proper heading hierarchy and semantic markup
- **Local SEO:** Address, business hours, and regional keywords
- **Trust Signals:** Business registration numbers and certifications displayed
- **Call-to-Actions:** Strategic placement of contact and consultation buttons

This website serves as a professional digital presence for Tabisuke Travel, emphasizing their specialized expertise in event-focused tourism while building trust through transparency about their business credentials and unique service approach.