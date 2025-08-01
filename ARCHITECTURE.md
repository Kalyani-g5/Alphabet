# Clean Architecture Structure

This project follows a clean architecture pattern with feature-based organization and nested routing.

## Project Overview

A typing tutor application for programming languages with multiple learning stages:

- **Alpha/Beta/Gamma Stages**: Traditional typing practice (letters, words, grammar)
- **Lambda Stage**: Programming language typing practice (C/C++, Rust, Python, etc.)
- **Advanced Features**: Progress reports, certifications, user management

## Directory Structure

```
src/
├── core/                     # Core application infrastructure
│   ├── store/               # Redux store and reducers
│   │   ├── index.ts
│   │   ├── store.ts
│   │   ├── rootReducer.ts
│   │   ├── userReducer.ts
│   │   ├── courseReducer.ts
│   │   ├── programReducer.ts
│   │   ├── reportReducer.ts
│   │   └── badgeReducer.ts
│   └── routing/             # Application routing
│       ├── routes.ts        # Route constants and paths
│       └── AppRouter.tsx    # React Router configuration
├── features/                # Feature-based modules
│   ├── auth/               # Authentication feature
│   │   ├── components/     # Auth-specific components
│   │   │   ├── Login.tsx
│   │   │   └── Account.tsx
│   │   ├── hooks/          # Auth-specific hooks
│   │   │   └── useAuth.ts
│   │   ├── services/       # Auth services
│   │   │   └── authService.ts
│   │   └── index.ts        # Feature exports
│   ├── typing/             # Typing tutor feature
│   │   ├── components/     # Typing-specific components
│   │   │   ├── Level.tsx
│   │   │   ├── Platform.tsx
│   │   │   ├── LetterPlatform.tsx
│   │   │   ├── WordPlatform.tsx
│   │   │   ├── GamePlatform.tsx
│   │   │   ├── Keyboard.tsx
│   │   │   ├── Level.css
│   │   │   ├── Platform.css
│   │   │   └── Keyboard.css
│   │   └── index.ts
│   ├── programming/        # Programming lessons feature (Lambda Stage)
│   │   ├── components/
│   │   │   ├── Program.tsx       # Programming exercise interface
│   │   │   └── LambdaLevel.tsx   # Programming language selection
│   │   └── index.ts
│   ├── dashboard/          # Dashboard feature (Main navigation hub)
│   │   ├── components/
│   │   │   ├── Dashboard.tsx     # Main dashboard with sidebar
│   │   │   ├── Certification.tsx # Certification stages
│   │   │   └── Help.tsx         # Help and support
│   │   └── index.ts
│   └── reports/            # Reports feature
│       ├── components/
│       │   ├── Reports.tsx       # Progress analytics
│       │   ├── ReportModal.tsx   # Report details modal
│       │   └── reports-dark-table.css
│       └── index.ts
├── shared/                 # Shared/reusable code
│   ├── components/         # Shared UI components
│   │   ├── BasicHeader.tsx
│   │   ├── Countdown.tsx
│   │   ├── ExitModal.tsx
│   │   ├── Missile.tsx
│   │   ├── PositionalAudio.tsx
│   │   ├── futuristic_hands.tsx
│   │   └── index.ts
│   ├── utils/              # Utility functions
│   │   ├── helper.ts         # General utilities
│   │   ├── lambda.ts         # Programming language configurations
│   │   ├── icons.ts          # Icon mappings
│   │   └── index.ts
│   ├── assets/             # Static assets
│   │   ├── images/         # Background images, finger animations
│   │   │   ├── background-*.jpg
│   │   │   ├── finger*.gif
│   │   │   └── gem_*.gif
│   │   ├── audio/          # Sound effects and music
│   │   │   ├── bell.mp3
│   │   │   ├── otherkey.mp3
│   │   │   └── dark-retro-synth-pop.mp3
│   │   └── fonts/          # Custom fonts
│   └── data/               # Static data
│       ├── lessons/        # XML lesson data files
│       │   ├── Lesson0.xml through Lesson18.xml
│       │   ├── lesson5.xml
│       │   └── lesson6.xml
│       └── topics/         # Programming topic configurations
│           ├── LamdaTopics.ts    # C/C++ programming exercises
│           ├── PythonTopics.ts   # Python programming exercises
│           └── RustTopics.ts     # Rust programming exercises
├── App.tsx                 # Main application component
├── Home.tsx               # Landing page
├── Edition.tsx            # Edition selection
├── SUC.tsx               # Under construction component
└── index.tsx             # Application entry point
```

## Routing Architecture

### Nested Route Structure

The application uses React Router v6 with nested routing for better organization:

```
/                           # Under construction page
/home                       # Landing page
/login                      # Authentication
/dashboard                  # Main dashboard (with sidebar)
├── /dashboard/lambda       # Programming languages (Lambda Stage)
├── /dashboard/reports      # Progress reports and analytics
├── /dashboard/accounts     # User account management
├── /dashboard/help         # Help and support
├── /dashboard/certification # Certification stages
├── /dashboard/alpha        # Alphabet typing practice
├── /dashboard/beta         # Word typing practice
└── /dashboard/gamma        # Grammar typing practice
/level                      # Individual typing lesson
/platform                   # Typing platform interface
/program                    # Programming exercise interface
/edition                    # Edition selection
```

### Route Benefits

1. **Nested Layout**: Dashboard provides consistent sidebar navigation
2. **Component Isolation**: Each route renders specific components within Dashboard
3. **State Management**: Dashboard state persists across child routes
4. **URL Structure**: Clean, hierarchical URLs reflect application structure

## Architecture Principles

### 1. Feature-Based Organization

- Each feature is self-contained with its own components, hooks, and services
- Features can import from shared modules but not from other features directly
- Clear separation of concerns

### 2. Layered Architecture

- **Core**: Infrastructure concerns (routing, store, global state)
- **Features**: Business logic and domain-specific components
- **Shared**: Reusable utilities, components, and assets

### 3. Import Hierarchy

```
Features → Shared → Core
```

- Features can import from Shared and Core
- Shared can import from Core
- Core has no internal dependencies
- Features should not import from other features directly

## Key Features

### Programming Language Support (Lambda Stage)

The application supports typing practice for multiple programming languages:

- **C/C++**: Systems programming, robotics control
- **Rust**: Memory-safe systems language
- **Python**: AI, machine learning, scripting
- **JavaScript/TypeScript**: Web development
- **And 30+ more languages** for comprehensive programming practice

### Analytics and Progress Tracking

- **Real-time Metrics**: WPM, accuracy, error tracking
- **Heatmap Visualization**: Key usage patterns
- **Finger Usage Analytics**: Individual finger performance
- **Progress Reports**: Historical performance data
- **Achievement System**: Unlockable stages and certifications

### Responsive Design

- **Adaptive Layouts**: Works on desktop, tablet, and mobile
- **Theme Support**: Dark/light mode compatibility
- **Accessibility**: Keyboard navigation and screen reader support

## State Management

### Redux Store Structure

```typescript
RootState {
  courseState: CourseState,      // Alpha/Beta/Gamma lessons
  programState: ProgramState,    // Lambda programming topics
  reportState: ReportState,      // Analytics and progress
  userState: UserState,          // Authentication and preferences
  badgeState: BadgeState         // Achievements and unlocks
}
```

### Data Flow

1. **User Actions** → Component events
2. **Components** → Dispatch Redux actions
3. **Reducers** → Update state
4. **Selectors** → Components re-render
5. **Side Effects** → API calls, local storage

## Development Workflow

### Adding New Features

1. Create feature directory in `src/features/`
2. Implement components, hooks, services
3. Create feature `index.ts` for exports
4. Add routing if needed
5. Update Redux state if required
6. Add tests for critical functionality

### Code Quality Standards

- **TypeScript**: Strict typing for all components
- **ESLint**: Code linting and style enforcement
- **Prettier**: Consistent code formatting
- **Component Architecture**: Functional components with hooks
- **Error Boundaries**: Graceful error handling

## Benefits

1. **Scalability**: Easy to add new features without affecting existing ones
2. **Maintainability**: Clear structure makes code easier to understand and modify
3. **Reusability**: Shared components and utilities reduce code duplication
4. **Testability**: Isolated features are easier to unit test
5. **Team Collaboration**: Developers can work on different features simultaneously
6. **Performance**: Lazy loading and code splitting for optimal bundle sizes
7. **User Experience**: Nested routing provides seamless navigation

## Usage Examples

### Importing from Features

```typescript
// ✅ Good - using feature index
import { Login } from '../features/auth';
import { LambdaLevel } from '../features/programming';

// ❌ Avoid - direct component import
import Login from '../features/auth/components/Login';
```

### Importing from Shared

```typescript
// ✅ Good - using shared utilities
import { calculateAccuracy, formatTime } from '../shared/utils';
import { ExitModal, Countdown } from '../shared/components';
```

### Working with Nested Routes

```typescript
// Dashboard component with nested routing
import { Outlet } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <main>
        <Outlet /> {/* Renders child routes */}
      </main>
    </div>
  );
}
```

### Redux Integration

```typescript
// Feature component using Redux
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../../core/store/rootReducer';

export default function Reports() {
  const reportData = useSelector((state: RootState) => state.reportState.report);
  const dispatch = useDispatch();

  // Component logic...
}
```

## Project Status

### ✅ Completed Features

- **Clean Architecture Implementation**: Feature-based organization
- **Nested Routing**: Dashboard with child routes
- **Lambda Stage**: Programming language typing practice
- **Analytics Dashboard**: Progress tracking and reports
- **State Management**: Redux store with proper structure
- **Asset Organization**: Centralized images, audio, fonts
- **TypeScript Integration**: Full type safety

### 🔄 Current Capabilities

- **40+ Programming Languages**: Comprehensive typing practice
- **Real-time Analytics**: WPM, accuracy, error tracking
- **Progress Visualization**: Charts, heatmaps, finger usage
- **Responsive Design**: Works across device sizes
- **Audio Feedback**: Sound effects and background music

### 🚀 Future Enhancements

- **User Authentication**: Login/logout functionality
- **Cloud Sync**: Progress backup and restore
- **Multiplayer Mode**: Competitive typing races
- **Custom Lessons**: User-created programming exercises
- **AI Tutoring**: Personalized learning recommendations

This architecture promotes clean code, separation of concerns, and makes the codebase highly maintainable and scalable as new features are added.
