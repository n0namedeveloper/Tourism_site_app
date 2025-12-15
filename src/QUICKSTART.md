
### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages (~30 seconds).

### Step 3: Start Development Server

```bash
npm run dev
```

Your site will open at `http://localhost:3000`.

---

## 🛠️ Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Check code quality |

---

## 🎨 Development Features

### Hot Module Replacement (HMR)
Changes appear instantly without page refresh!

### TypeScript IntelliSense
Full autocomplete and type checking in VS Code.

### Fast Refresh
React components update instantly when you save.

### Optimized Builds
Production builds are minified and tree-shaken.

---

## 🐛 Troubleshooting

### Port 3000 is already in use
Edit `vite.config.ts` line 11:
```typescript
server: {
  port: 3001, // Change to any available port
  open: true
}
```

### Module not found errors
Make sure files are in `src/` directory:
```bash
ls src/components/  # Should show all your components
```

### TypeScript errors
Restart your editor and TypeScript server:
- VS Code: `Cmd/Ctrl + Shift + P` → "Restart TS Server"

### Styles not loading
Check that `src/styles/globals.css` exists and is imported in `src/main.tsx`.

---

## Mobile Development

### View on Phone
1. Find your computer's local IP:
   ```bash
   # macOS/Linux
   ifconfig | grep "inet "
   
   # Windows
   ipconfig
   ```

2. Access from phone: `http://YOUR_IP:3000`

### Responsive Testing in Browser
- Chrome DevTools: `Cmd/Ctrl + Shift + M`
- Firefox: `Cmd/Ctrl + Shift + M`

---

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

This creates a `dist/` folder ready to deploy.

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Import to Vercel
3. Deploy automatically!

### Deploy to Netlify
1. Push code to GitHub
2. Connect to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
