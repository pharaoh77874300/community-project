# Technical Specifications: Phase 1 Features

**Document Version:** 1.0  
**Last Updated:** June 24, 2026  
**Status:** Draft  

---

## Table of Contents

1. [Unified Messaging Hub](#1-unified-messaging-hub)
2. [Smart Absence Alert System](#2-smart-absence-alert-system)
3. [Dark Mode & Quick Wins](#3-dark-mode--quick-wins)

---

# 1. Unified Messaging Hub

## 1.1 Overview

A real-time, role-based messaging system enabling teachers, students, parents, and admins to communicate within secure channels (1-on-1, class groups, broadcast). Replaces fragmented communication across multiple pages.

**Scope:**
- Real-time messaging with delivery status
- Role-based access control (who can message whom)
- Threaded conversations by class/subject
- Search across message history
- Read receipts & typing indicators
- Notification system (in-app + email digest)

**Out of Scope (Phase 2+):**
- Video/audio calls (reserved for Video Conferencing feature)
- Message encryption beyond canister security
- Message retention policies / auto-delete

---

## 1.2 Data Model (Motoko Backend)

### Message Record
```motoko
type Message = {
  id: Text;              // UUID
  threadId: Text;        // References MessageThread
  senderId: Principal;   // Who sent it
  senderRole: Role;      // Admin | Teacher | Student | Parent
  senderName: Text;      // Display name
  content: Text;         // Message body (plain text, max 5000 chars)
  sentAt: Nat64;         // Timestamp (nanoseconds)
  readBy: [(Principal, Nat64)]; // Reader principal + read timestamp
  editedAt: ?Nat64;      // Edited timestamp (if modified)
  attachmentIds: [Text]; // References to file blobs (Phase 2)
};

type MessageThread = {
  id: Text;              // UUID
  name: Text;            // "Class 10-A", "1-on-1: John & Jane", etc.
  threadType: {
    #direct;             // 1-on-1 between two users
    #class;              // All students + teachers of a class
    #subject;            // Subject-specific (e.g., "Math - Class 10-A")
    #broadcast;          // Admin-to-all or teacher-to-class announcement
  };
  participants: [Principal]; // All members
  createdBy: Principal;
  createdAt: Nat64;
  lastMessageAt: Nat64;
  archivedAt: ?Nat64;    // NULL if active
  settings: ThreadSettings;
};

type ThreadSettings = {
  isMuted: Bool;         // Per-user mute state (stored client-side)
  pinnedAt: ?Nat64;      // Pinned threads bubble up
};

type Notification = {
  id: Text;
  recipientId: Principal;
  threadId: Text;
  messageId: Text;
  type: {
    #newMessage;
    #mentioned;          // @username tag
    #readReceipt;
  };
  createdAt: Nat64;
  readAt: ?Nat64;
};
