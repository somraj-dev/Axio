# AxioVital Provider Environment (APE)

> Enterprise-grade healthcare workstation platform — like Bloomberg Terminal for healthcare operations.

## Overview

AxioVital Provider Environment is a licensed desktop operating environment designed for healthcare organizations. It provides real-time analytics, intelligent workflows, and unified operations management through an installable desktop application.

## Architecture

```
Hospital Staff
       |
AxioVital Provider Environment
(Electron Desktop App)
       |
AxioVital Cloud Platform
       |
Provider Network
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Desktop Framework | Electron |
| UI Framework | React 19 + TypeScript |
| Build Tool | Vite (via electron-vite) |
| Styling | Tailwind CSS |
| State Management | Zustand |
| Charts | Recharts + Custom SVG |
| Animations | Framer Motion |
| Monorepo | Turborepo + pnpm |
| Backend (Phase 2) | NestJS + PostgreSQL + Redis |

## Getting Started

### Prerequisites

- Node.js >= 20
- pnpm >= 9

### Install

```bash
pnpm install
```

### Development

```bash
pnpm dev:desktop
```

### Build

```bash
pnpm build:desktop
```

### Package (create installer)

```bash
# Windows
pnpm --filter @axiovital/desktop package:win

# macOS
pnpm --filter @axiovital/desktop package:mac

# Linux
pnpm --filter @axiovital/desktop package:linux
```

## Project Structure

```
axio/
├── apps/
│   └── desktop/           # Electron desktop client
│       ├── src/main/      # Electron main process
│       ├── src/preload/   # Context bridge
│       └── src/renderer/  # React UI
├── packages/
│   └── types/             # Shared TypeScript types
├── turbo.json             # Turborepo config
└── pnpm-workspace.yaml    # Workspace config
```

## License Activation

On first launch, enter:
- **Organization ID** (e.g., `apollo-india`)
- **Product Key** (e.g., `AXV-PRO-2026-A1B2C`)
- **Admin Email**

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` | Open Command Palette |
| `Ctrl+N` | New Patient |
| `Ctrl+Shift+A` | New Appointment |

## License

Proprietary — AxioVital Technologies
