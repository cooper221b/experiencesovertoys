# 🚀 Experiences Over Toys

A modern web application that helps families and friends contribute to meaningful experiences instead of buying toys. Create lasting memories and inspire young minds with unforgettable moments.

![Experiences Over Toys](https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=1200&h=400&fit=crop)

## ✨ Features

### 🏠 Homepage
- **Stunning Hero Section**: Features a child in awe watching a SpaceX rocket launch
- **Featured Experiences**: Curated selection of inspiring experiences
- **Quick Navigation**: Easy access to discover and profile pages

### 🔍 Discover Page
- **Advanced Search**: Find experiences by keywords, location, or description
- **Smart Filters**:
  - Age groups (3-5, 6-9, 10-14, 15-18, 19-21)
  - Interests (STEM, Sports, Arts & Creativity, Nature & Outdoors, Music & Performance, Technology, Adventure, Learning & Education, Cultural Experiences, Space & Science)
- **Top 25 Lists**: View top recommendations for each age bracket
- **Beautiful Cards**: Experience tiles with images, progress bars, and child icons

### 👤 Profile Dashboard
- **Family Management**: View all children and their associated experiences
- **Active Experiences**: Track ongoing fundraising efforts
- **Completed Experiences**: View past adventures with uploaded photos/videos
- **Add Experiences**: Create custom experiences or browse the discover page
- **Upload Media**: Share photos and videos from completed experiences
- **Child Filtering**: View experiences for specific children or all at once

### 💳 Experience Cards
- **Visual Progress**: GoFundMe-style progress bars showing funding status
- **Cost Display**: Clear visualization of raised vs. total cost
- **Child Identification**: Color-coded icons showing which child the experience is for
- **Location Tags**: Quick reference to where the experience takes place

### 📊 Detailed Experience Modal
- **Full Description**: Complete details about the experience
- **Cost Breakdown**:
  - Tickets
  - Transportation
  - Hotel
  - Other expenses
- **Funding Progress**: Visual representation with progress bar
- **Contribute Button**: Easy way for family and friends to contribute
- **When & Where**: Date and location information
- **Memory Gallery**: View photos and videos from completed experiences

## 🎨 Design

The application features a minimal, Airbnb-inspired design with:
- Clean, modern interface
- Smooth animations and transitions
- Responsive layout (mobile, tablet, desktop)
- Beautiful gradient accents (blue to purple)
- Card-based layouts
- Professional typography

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Image Optimization**: Next.js Image component
- **Icons**: Heroicons (inline SVG)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd experiencesovertoys
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
experiencesovertoys/
├── app/
│   ├── discover/
│   │   └── page.tsx          # Discovery page with search and filters
│   ├── profile/
│   │   └── page.tsx          # Parent dashboard
│   ├── layout.tsx            # Root layout with navbar
│   ├── page.tsx              # Homepage
│   └── globals.css           # Global styles
├── components/
│   ├── ExperienceCard.tsx    # Experience tile component
│   ├── ExperienceModal.tsx   # Detailed experience view
│   ├── Hero.tsx              # Homepage hero section
│   ├── Navbar.tsx            # Navigation bar
│   └── SearchFilters.tsx     # Search and filter controls
├── lib/
│   └── data.ts               # Sample data and experiences
├── types/
│   └── index.ts              # TypeScript type definitions
└── README.md
```

## 📝 Data Structure

### Experience
```typescript
interface Experience {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  imageUrl: string;
  totalCost: number;
  raised: number;
  costBreakdown: {
    tickets: number;
    transportation: number;
    hotel: number;
    other?: number;
  };
  childId: string;
  ageGroup: '3-5' | '6-9' | '10-14' | '15-18' | '19-21';
  interests: Interest[];
  when?: string;
  location: string;
  isCompleted: boolean;
  media?: {
    photos: string[];
    videos: string[];
  };
}
```

## 🎯 Use Cases

### For Parents
1. Create a profile for your family
2. Add experiences you want for your children
3. Share with family and friends for contributions
4. Track funding progress
5. Upload photos and videos after experiences

### For Contributors (Family & Friends)
1. Browse available experiences
2. Filter by child's age and interests
3. View detailed cost breakdowns
4. Contribute any amount
5. See the impact of their contribution

## 🌟 Sample Experiences

The app comes with 15+ sample experiences across all age groups:

**Ages 3-5**: Petting Zoo, Children's Museum, Aquarium
**Ages 6-9**: SpaceX Rocket Launch, Museum Overnight, LEGOLAND
**Ages 10-14**: National Park Camping, Coding Bootcamp, Broadway Show
**Ages 15-18**: NASA Space Camp, Mountain Climbing, European Tour
**Ages 19-21**: Scuba Certification, Tech Internship, Music Festival

## 🎨 Customization

### Adding New Experiences
Edit `lib/data.ts` to add more experiences to the `sampleExperiences` array.

### Changing Colors
Child colors are defined in the `sampleChildren` array in `lib/data.ts`.

### Adding Interests
Add new interests to the `Interest` type in `types/index.ts` and update `allInterests` in `lib/data.ts`.

## 🔮 Future Enhancements

- [ ] User authentication and real user profiles
- [ ] Payment integration (Stripe, PayPal)
- [ ] Email notifications for contributors
- [ ] Social sharing features
- [ ] Experience recommendations based on interests
- [ ] Calendar integration
- [ ] Mobile app (React Native)
- [ ] Real-time funding updates
- [ ] Comments and messages from contributors
- [ ] Experience planning tools (checklists, packing lists)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 💡 Inspiration

The idea behind this project is simple but powerful: **experiences shape who we become, toys get forgotten**. By helping families pool resources for meaningful experiences, we're investing in memories, learning, and inspiration that will last a lifetime.

Whether it's watching a rocket launch, camping under the stars, or learning to code, these experiences open young minds to possibilities and create bonds that last forever.

---

**Built with ❤️ for families who value experiences over things**
