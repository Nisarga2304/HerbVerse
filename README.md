# HerbVerse 🌿

A comprehensive plant identification and herbal remedy platform built with React and Vite.

## Features

- 🔍 Plant Identification with AI
- 🌱 Extensive Herbal Database
- 🏥 Disease-to-Remedy Mapping
- 📱 Responsive Design
- 🎨 Beautiful UI with Tailwind CSS

## Getting Started

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourusername/herbverse.git
cd herbverse
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
   - Sign up for a Perenual API key at https://perenual.com/docs/api
   - Create a \`.env\` file in the root directory
   - Add your API key:
     \`\`\`
     VITE_PERENUAL_API_KEY=your_api_key_here
     \`\`\`

4. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

## Testing the Implementation

1. Plant Identification:
   - Go to the /identifier route
   - Upload a clear image of a plant
   - Check the identification results

2. Plant Database:
   - Browse the plant list
   - Click on individual plants for detailed information
   - Test the search functionality

3. Disease Remedies:
   - Navigate to the disease list
   - Search for specific conditions
   - View recommended herbal remedies

## Technology Stack

- React 19
- Vite
- Tailwind CSS
- Zustand (State Management)
- Framer Motion
- Perenual API

## Project Structure

\`\`\`
src/
├── components/     # Reusable UI components
├── pages/         # Route components
├── services/      # API integration
├── store/         # State management
├── styles/        # Global styles
└── utils/         # Helper functions
\`\`\`

## Error Handling

The application includes comprehensive error handling:
- API request failures
- Image upload issues
- Plant identification errors
- Network connectivity problems

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - feel free to use this project for your own purposes.
