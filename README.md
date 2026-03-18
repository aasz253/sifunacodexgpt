
🤖 Sifuna CodeXGPT - AI Coding Assistant
https://img.shields.io/badge/Flutter-3.0+-blue.svg
https://img.shields.io/badge/Dart-3.0+-blue.svg
https://img.shields.io/badge/License-MIT-yellow.svg
https://img.shields.io/badge/PRs-welcome-brightgreen.svg

<p align="center"> <img src="assets/logo.png" width="200" alt="Sifuna CodeXGPT Logo"> </p><p align="center"> <b>Learn, Code, and Debug with AI - Your Personal Programming Assistant</b> </p><p align="center"> <img src="assets/screenshots/home.png" width="200" alt="Home Screen"> <img src="assets/screenshots/chat.png" width="200" alt="Chat Interface"> <img src="assets/screenshots/code.png" width="200" alt="Code Editor"> </p>
🌟 About Sifuna CodeXGPT
Sifuna (meaning "we learn" in some African languages) is an intelligent coding assistant that helps programmers of all levels learn, write, and debug code. Powered by advanced AI models, it provides real-time coding assistance, explanations, and best practices.

✨ Key Features
💬 AI-Powered Chat
Natural conversation about programming concepts

Code explanations in simple terms

Debugging assistance for your code

Best practices and optimization tips

📝 Multi-Language Support
Python, JavaScript, Java, C++, Dart/Flutter

HTML/CSS, SQL, Go, Rust, and more

Language-specific syntax highlighting

Framework guidance (React, Flutter, Django, etc.)

🔍 Smart Code Analysis
Real-time code review

Bug detection and fixes

Performance optimization suggestions

Security vulnerability alerts

📚 Learning Mode
Step-by-step tutorials

Interactive coding challenges

Project-based learning paths

Progress tracking

🎨 Beautiful UI
Clean, modern Material Design 3

Dark/Light theme support

Code syntax highlighting

Responsive layout for all devices

🔧 Developer Tools
Built-in code editor

Syntax highlighting

Code snippets library

Export/share code

🚀 Getting Started
Prerequisites
Flutter SDK (3.0 or higher)

Dart SDK (3.0 or higher)

Android Studio / VS Code

API Key from OpenRouter/OpenAI

Installation
Clone the repository

bash
git clone https://github.com/aasz253/sifunacodexgpt.git
cd sifunacodexgpt
Install dependencies

bash
flutter pub get
Add your API Key

Create a .env file in the root directory:

env
OPENROUTER_API_KEY=your_api_key_here
OPENAI_API_KEY=your_api_key_here
Or add directly in lib/config/api_config.dart

Run the app

bash
flutter run
Build APK
bash
flutter build apk --release
🏗️ Project Structure
text
lib/
├── main.dart                 # App entry point
├── config/                   # Configuration files
│   ├── api_config.dart       # API keys and endpoints
│   └── themes.dart           # App themes
├── models/                   # Data models
│   ├── chat_message.dart      # Message model
│   ├── code_snippet.dart      # Code snippet model
│   └── user_prefs.dart        # User preferences
├── screens/                   # UI Screens
│   ├── home_screen.dart        # Main dashboard
│   ├── chat_screen.dart        # AI chat interface
│   ├── code_editor_screen.dart # Code editor
│   ├── learn_screen.dart       # Learning modules
│   └── settings_screen.dart    # Settings
├── widgets/                   # Reusable widgets
│   ├── message_bubble.dart     # Chat message UI
│   ├── code_block.dart         # Code display with syntax highlighting
│   ├── language_selector.dart  # Language picker
│   └── loading_indicator.dart   # Custom loading animations
├── services/                  # Business logic
│   ├── ai_service.dart         # AI API integration
│   ├── storage_service.dart    # Local data storage
│   └── analytics_service.dart  # Usage tracking
└── utils/                     # Utilities
    ├── constants.dart          # App constants
    ├── syntax_highlighter.dart  # Code highlighting
    └── validators.dart          # Input validation
🎯 How to Get API Keys
Option 1: OpenRouter (Recommended - Multiple Models)
Visit OpenRouter.ai

Sign up for free account

Go to Keys section

Create new API key

Copy and add to your app

Option 2: OpenAI
Visit OpenAI Platform

Create account and add payment method

Go to API keys section

Generate new key

Option 3: Google Gemini (Free Tier)
Visit Google AI Studio

Sign in with Google

Get API key

Free tier available!

🛠️ Built With
Flutter - UI framework

Provider/Riverpod - State management

Dio - HTTP client for API calls

Highlight - Code syntax highlighting

Markdown - Rich text formatting

Hive/SharedPreferences - Local storage

URL Launcher - External links

📱 Features in Detail
1. AI Chat Assistant
dart
// Example: Send message to AI
final response = await AIService.sendMessage(
  message: "How do I create a List in Dart?",
  language: "dart",
  context: previousMessages
);
2. Code Editor
Syntax highlighting for 20+ languages

Auto-completion suggestions

Error highlighting

Code formatting

3. Learning Paths
Beginner to Advanced tracks

Language-specific tutorials

Practice exercises

Project challenges

🎨 Screenshots
<details> <summary>Click to expand screenshots</summary>
Home Dashboard	AI Chat	Code Editor
https://assets/screenshots/home.png	https://assets/screenshots/chat.png	https://assets/screenshots/editor.png
Learning Mode	Dark Theme	Settings
https://assets/screenshots/learn.png	https://assets/screenshots/dark.png	https://assets/screenshots/settings.png
</details>
🚦 Roadmap
Phase 1 (Current) ✅
Basic AI chat functionality

Multiple language support

Code syntax highlighting

Dark/light theme

Phase 2 (In Progress) 🚧
Voice input for coding

Code execution sandbox

Save chat history

Share code snippets

Phase 3 (Planned) 📅
Community features

Collaborative coding

Mobile-optimized code runner

Offline mode with local LLM

🤝 Contributing
Contributions are welcome! Here's how you can help:

Fork the repository

Create a feature branch

bash
git checkout -b feature/AmazingFeature
Commit changes

bash
git commit -m 'Add amazing feature'
Push to branch

bash
git push origin feature/AmazingFeature
Open a Pull Request

Development Guidelines
Follow Flutter/Dart best practices

Write clean, documented code

Add tests for new features

Update documentation

📝 License
Distributed under the MIT License. See LICENSE for more information.

📧 Contact & Support
Developer: aasz253

Project Link: https://github.com/aasz253/sifunacodexgpt

Report Issues: GitHub Issues

🙏 Acknowledgments
OpenRouter for AI API access

Flutter community for amazing packages

All contributors and testers

African tech community for inspiration

<p align="center"> <b>Made with ❤️ for African developers, by African developers</b> </p><p align="center"> <i>Sifuna - We Learn Together</i> </p>
🚀 Quick Setup Commands
bash
# Clone and setup
git clone https://github.com/aasz253/sifunacodexgpt.git
cd sifunacodexgpt
flutter pub get

# Create .env file (add your API keys)
echo "OPENROUTER_API_KEY=your_key_here" > .env

# Run the app
flutter run
📊 Stats
https://img.shields.io/github/stars/aasz253/sifunacodexgpt?style=social
https://img.shields.io/github/forks/aasz253/sifunacodexgpt?style=social
https://img.shields.io/github/watchers/aasz253/sifunacodexgpt?style=social
