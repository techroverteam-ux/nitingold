# Aurora Gold ERP - Manufacturing & Wholesale System

Complete B2B Jewelry eCommerce & Management System with Manufacturing and Wholesale capabilities.

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Docker & Docker Compose
- Git

### Installation & Setup

1. **Clone & Install**
```bash
git clone <repository-url>
cd GOLD
npm install
```

2. **Start Database (Docker)**
```bash
npm run docker:up
```

3. **Seed Database**
```bash
npm run seed
```

4. **Start Development**
```bash
npm run dev
```

5. **Build for Production**
```bash
npm run build
npm start
```

## 🔐 Demo Accounts

| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| **Admin** | admin@auroragold.com | admin123 | Full System Access |
| **Manager** | manager@auroragold.com | manager123 | Management Operations |
| **Manufacturer** | manufacturer@auroragold.com | mfg123 | Production & Quality |
| **Wholesaler** | wholesaler@auroragold.com | wholesale123 | Bulk Orders & Retailers |
| **Sales** | sales@auroragold.com | sales123 | Sales & Customer Management |
| **Supplier** | supplier@auroragold.com | supplier123 | Supply Chain |
| **Customer** | customer@auroragold.com | customer123 | Shopping & Orders |

## 🏗️ Tech Stack

- **Frontend**: Next.js 15 + React 19 + TypeScript
- **Styling**: Tailwind CSS + Royal Gold Theme
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT + bcrypt
- **UI**: Lucide React Icons + Framer Motion
- **Infrastructure**: Docker + Docker Compose

## 📊 Features

### Core ERP Modules
- ✅ **Dashboard** - Role-based analytics & metrics
- ✅ **Inventory Management** - Real-time stock tracking
- ✅ **Manufacturing** - Production orders & quality control
- ✅ **Invoicing** - GST compliant invoice generation
- ✅ **Order Management** - Complete order lifecycle
- ✅ **Customer Management** - B2B customer relationships

### Business Operations
- ✅ **Multi-role Authentication** - 7 user roles with specific permissions
- ✅ **Product Catalog** - Gold, Silver, Diamond, Platinum jewelry
- ✅ **Export Functionality** - CSV, JSON, PDF exports
- ✅ **Print Management** - Professional invoice printing
- ✅ **Real-time Calculations** - GST, pricing, inventory

### Technical Features
- ✅ **Server-Side Rendering** - SEO optimized
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **API Integration** - RESTful APIs
- ✅ **Database Optimization** - Indexed collections
- ✅ **Security** - JWT authentication, password hashing

## 🐳 Docker Commands

```bash
# Start MongoDB & Mongo Express
npm run docker:up

# Stop containers
npm run docker:down

# View logs
npm run docker:logs

# Complete setup (Docker + Seed)
npm run setup
```

## 🌐 Access Points

- **Application**: http://localhost:3000
- **Database Admin**: http://localhost:8081 (Mongo Express)
- **MongoDB**: mongodb://localhost:27017

## 📁 Project Structure

```
GOLD/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # ERP dashboard modules
│   ├── shop/              # eCommerce frontend
│   └── cart/              # Shopping cart
├── lib/                   # Utilities & configurations
│   ├── models/            # MongoDB schemas
│   ├── auth/              # Authentication utilities
│   └── utils/             # Helper functions
├── components/            # Reusable UI components
├── scripts/               # Database seeding
└── docker-compose.yml     # Docker configuration
```

## 🎨 Design System

**Royal Gold Theme**
- Primary: #C7A252 (Royal Gold)
- Secondary: #1C1C1C (Dark Charcoal)
- Typography: Inter + Playfair Display
- Components: Rounded corners (2xl), Glassmorphism effects

## 📅 Date Format

Global format: `dd-MMM-yyyy` (e.g., 12-Oct-2025)

## 🔧 Development

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Database operations
npm run seed              # Seed initial data
npm run docker:up         # Start MongoDB
npm run docker:down       # Stop MongoDB
```

## 🏭 Business Modules

### Manufacturing
- Production order tracking
- Raw material management
- Quality control dashboard
- Finished goods inventory

### Wholesale
- Bulk order processing
- Retailer management
- Price list management
- Shipment tracking

### Retail
- Product catalog browsing
- Shopping cart functionality
- Order placement & tracking
- Invoice generation

---

**Aurora Gold ERP** - Premium Jewelry Manufacturing & Wholesale Management System
