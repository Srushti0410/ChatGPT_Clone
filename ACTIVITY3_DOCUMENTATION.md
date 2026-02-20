# Activity 3 - React.js Single Page Application

## Reference Website
**ChatGPT by OpenAI** - https://chat.openai.com

This project is a React-based clone of the ChatGPT interface, implementing the same layout, interactivity, and user experience using component-based architecture.

---

## Components Created (7 Total)

### 1. **App.tsx** (Main Component)
- Root component managing global application state
- Handles conversation management, theme switching, and message flow
- Coordinates all child components

### 2. **Header.jsx**
- Top navigation bar
- Contains sidebar toggle button
- Theme switcher (dark/light mode)

### 3. **Sidebar.jsx**
- Displays list of conversations
- Supports conversation selection, creation, and deletion
- Shows active conversation with highlight
- User account section at bottom

### 4. **MessageList.jsx**
- Container component for displaying all messages
- Shows typing indicator when AI is responding
- Renders ChatMessage components

### 5. **ChatMessage.jsx**
- Individual message bubble component
- Displays user or AI messages with appropriate styling
- Interactive buttons (copy, like, dislike, regenerate)
- Hover effects for action buttons

### 6. **ChatInput.jsx**
- Message input form with textarea
- Real-time form validation
- Send button with disabled states
- Attachment button (UI only)

### 7. **EmptyState.jsx**
- Welcome screen shown for new chats
- Example prompt cards
- Click-to-use functionality for examples

---

## Props Usage

### Props are used extensively across components:

**Sidebar Component Props:**
- `conversations` - Array of conversation objects
- `activeConversation` - ID of current conversation
- `onSelectConversation` - Handler function
- `onNewChat` - Handler function
- `onDeleteConversation` - Handler function
- `onToggleSidebar` - Handler function
- `theme` - Current theme ('dark' or 'light')

**ChatMessage Component Props:**
- `message` - Message object with id, role, content
- `theme` - Current theme for styling

**ChatInput Component Props:**
- `onSendMessage` - Handler to send messages
- `disabled` - Boolean for submit state
- `theme` - Current theme

**EmptyState Component Props:**
- `onSendMessage` - Handler for example clicks
- `theme` - Current theme

**Header Component Props:**
- `onToggleSidebar` - Handler function
- `sidebarOpen` - Boolean state
- `theme` - Current theme
- `onToggleTheme` - Handler function

**MessageList Component Props:**
- `messages` - Array of message objects
- `isTyping` - Boolean indicator
- `theme` - Current theme

---

## State + Interactive Features Implemented (7 Features)

### 1. **Theme Toggle (Dark/Light Mode)**
- State: `theme` in App.tsx
- Toggles between 'dark' and 'light' themes
- Updates all component styling dynamically
- **Location:** Header component, theme switcher button

### 2. **Form Validation**
- State: `message` and `error` in ChatInput.jsx
- Validates message is not empty
- Validates minimum length (2 characters)
- Shows error feedback in red
- **Location:** ChatInput component

### 3. **Show/Hide Sidebar (Conditional Rendering)**
- State: `sidebarOpen` in App.tsx
- Toggles sidebar visibility
- Responsive button appears when sidebar hidden
- **Location:** Sidebar toggle buttons

### 4. **Navigation Highlight (Active State)**
- State: `activeConversation` in App.tsx
- Highlights currently active conversation
- Visual feedback for selected item
- **Location:** Sidebar conversation list

### 5. **Button Interactions**
- Multiple button handlers:
  - New Chat creation
  - Delete conversation
  - Send message
  - Copy message
  - Edit conversation title
- **Location:** Throughout all components

### 6. **Message Copy Feature**
- State: `copied` in ChatMessage.jsx
- Copies message to clipboard
- Shows "Copied!" feedback for 2 seconds
- **Location:** ChatMessage action buttons

### 7. **BONUS: localStorage for Theme Persistence**
- Uses `useEffect` hooks in App.tsx
- Saves theme preference to localStorage
- Loads saved theme on app start
- Persists across page refreshes
- **Location:** App.tsx useEffect hooks

---

## React Requirements Compliance

✅ **Component Structure:** 7 reusable components (exceeded minimum of 5)

✅ **Props:** All components receive data via props (exceeded minimum of 2)

✅ **State + Events:** 7 interactive features implemented (exceeded minimum of 4)

✅ **No DOM Manipulation:** All UI updates are state-driven, no `document.getElementById()` or manual DOM manipulation

✅ **React Only:** No jQuery used

✅ **CSS Framework:** Tailwind CSS used for styling

✅ **Responsive Design:** Fully responsive layout works on mobile and desktop

---

## Additional Features

- **Typing Indicator:** Animated dots while AI is "thinking"
- **Hover Effects:** Action buttons appear on message hover
- **Edit Mode:** Inline editing for conversation titles
- **Auto-scroll:** Messages area scrolls to show new messages
- **Mock AI Responses:** Simulated responses for demo purposes
- **Smooth Transitions:** CSS transitions for theme switching and UI interactions

---

## Technologies Used

- **React 18.3.1** - Component-based UI library
- **JavaScript (JSX)** - Programming language
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Vite** - Build tool and dev server

---

## How State Drives the UI

All UI changes are managed through React state:

1. **Conversations** → Managed in `conversations` state array
2. **Active Chat** → Determined by `activeConversation` state
3. **Theme** → Controlled by `theme` state (with localStorage sync)
4. **Sidebar Visibility** → Controlled by `sidebarOpen` state
5. **Typing Indicator** → Controlled by `isTyping` state
6. **Form Validation** → Controlled by `message` and `error` states
7. **Message Actions** → Controlled by component-level states

No direct DOM manipulation is used anywhere in the application.

---

## Screenshots Required

### Desktop View
- Full interface with sidebar visible
- Chat conversation with multiple messages
- Theme toggle in both dark and light modes

### Mobile View
- Responsive layout with collapsible sidebar
- Touch-friendly interface elements
- Message input optimized for mobile

### Interactions
1. **Form Validation** - Show error message when submitting empty/short message
2. **Theme Toggle** - Before/after switching between dark and light mode
3. **Sidebar Toggle** - Show/hide sidebar functionality
4. **Message Hover** - Action buttons appearing on message hover

---

## Project Structure

```
/src
  /app
    App.tsx              # Main component with state management
    /components
      Header.jsx         # Top bar with theme toggle
      Sidebar.jsx        # Conversation list sidebar
      MessageList.jsx    # Message container
      ChatMessage.jsx    # Individual message
      ChatInput.jsx      # Input form with validation
      EmptyState.jsx     # Welcome screen
```

---

## Submission Checklist

✅ React project with component-based architecture
✅ Minimum 5 components (7 created)
✅ Props used in multiple components (all components)
✅ 4+ interactive features (7 implemented)
✅ No DOM manipulation (fully state-driven)
✅ Responsive design (mobile + desktop)
✅ Reference URL documented
✅ localStorage bonus feature implemented
✅ Form validation implemented
✅ Theme toggle implemented
✅ Show/hide sections implemented

---

## Features Summary (6-8 lines)

This ChatGPT clone demonstrates complete React mastery through 7 modular components. Props flow data from App.tsx to Sidebar, Header, MessageList, ChatMessage, ChatInput, and EmptyState components. State management drives all interactivity including theme toggling (with localStorage persistence), form validation with real-time error feedback, sidebar show/hide functionality, and active conversation highlighting. The application maintains responsive design across devices without any direct DOM manipulation. All UI updates happen through React's declarative state changes. Interactive features include conversation CRUD operations, message copying with feedback, and typing indicators for enhanced user experience.

---

## Author Notes

This project successfully converts a complex UI (ChatGPT) into a fully functional React single-page application. All Activity 1 layout requirements are maintained with Tailwind CSS, while Activity 2 interactivity is reimplemented using React state and events instead of vanilla JavaScript DOM manipulation. The component architecture is modular, reusable, and follows React best practices.
