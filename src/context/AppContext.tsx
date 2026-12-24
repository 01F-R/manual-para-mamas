"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  AiChatMessage,
  BabyAgeRange,
  CalendarBlock,
  CalendarFocusOption,
  ForumPost,
  MeetingEvent,
  MomUser,
  TicketBooking,
} from "@/types";
import { INITIAL_FORUM_POSTS } from "@/data/community";
import { SUBSCRIPTION_METRICS } from "@/data/events";
import { generateContextualAiReply } from "@/data/safety";
import {
  INITIAL_CALENDAR_BLOCKS,
  parseNotesToCalendarBlocks,
} from "@/lib/aiParser";
import { calculateTicketTotals } from "@/lib/pricing";

const STORAGE_KEY = "mpm_mvp_v2_state";

interface PersistedState {
  user: MomUser | null;
  juryMode: boolean;
  chatRemaining: number;
  chatLastResetDate: string;
  chatMessages: AiChatMessage[];
  calendarFreeRemaining: number;
  calendarBlocks: CalendarBlock[];
  posts: ForumPost[];
  bookings: TicketBooking[];
}

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createDefaultState(): PersistedState {
  return {
    user: null,
    juryMode: false,
    chatRemaining: SUBSCRIPTION_METRICS.chatDailyLimit,
    chatLastResetDate: getTodayDateString(),
    chatMessages: [],
    calendarFreeRemaining: SUBSCRIPTION_METRICS.calendarFreeUses,
    calendarBlocks: INITIAL_CALENDAR_BLOCKS,
    posts: INITIAL_FORUM_POSTS,
    bookings: [],
  };
}

export interface AppContextValue {
  isHydrated: boolean;
  user: MomUser | null;
  juryMode: boolean;
  chatRemaining: number;
  chatDailyLimit: number;
  chatMessages: AiChatMessage[];
  calendarFreeRemaining: number;
  calendarFreeLimit: number;
  calendarBlocks: CalendarBlock[];
  posts: ForumPost[];
  bookings: TicketBooking[];

  registerMom: (payload: {
    name: string;
    email: string;
    babyAgeRange: BabyAgeRange;
  }) => void;
  loginDemoMom: () => void;
  logoutMom: () => void;
  acceptSafetyCommitment: () => void;
  updateBabyAgeRange: (ageRange: BabyAgeRange) => void;
  toggleJuryMode: () => void;
  resetDemoLimits: () => void;

  sendAiChatQuestion: (
    question: string
  ) => { ok: boolean; error?: string };

  generateCalendarWithAi: (
    notes: string,
    focus: CalendarFocusOption
  ) => { ok: boolean; requiresUpgrade?: boolean };
  activateCalendarSubscription: () => void;
  resetCalendarToExample: () => void;
  toggleCalendarBlock: (id: string) => void;
  simulateCalendarDemoProgress: () => void;

  createForumPost: (payload: {
    title: string;
    content: string;
    category: ForumPost["category"];
  }) => void;
  toggleLikePost: (postId: string) => void;
  addCommentToPost: (postId: string, content: string) => void;
  reportPost: (postId: string) => void;

  bookMeetingTicket: (payload: {
    event: MeetingEvent;
    attendeeName: string;
    attendeeEmail: string;
    quantity: number;
    includeChildcare: boolean;
    paymentMethod: TicketBooking["paymentMethod"];
  }) => TicketBooking;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(createDefaultState);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const today = getTodayDateString();
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        const shouldResetDailyChat = parsed.chatLastResetDate !== today;
        setState((prev) => ({
          ...prev,
          ...parsed,
          chatRemaining: shouldResetDailyChat
            ? SUBSCRIPTION_METRICS.chatDailyLimit
            : (parsed.chatRemaining ?? SUBSCRIPTION_METRICS.chatDailyLimit),
          chatLastResetDate: today,
          posts:
            parsed.posts && parsed.posts.length > 0
              ? parsed.posts
              : INITIAL_FORUM_POSTS,
          calendarBlocks:
            parsed.calendarBlocks && parsed.calendarBlocks.length > 0
              ? parsed.calendarBlocks
              : INITIAL_CALENDAR_BLOCKS,
        }));
      }
    } catch {
      // Fallback to default state if localStorage is unavailable or corrupted
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, isHydrated]);

  const registerMom = useCallback(
    (payload: { name: string; email: string; babyAgeRange: BabyAgeRange }) => {
      const newUser: MomUser = {
        id: `mom-${Date.now()}`,
        name: payload.name.trim() || "Laura",
        email: payload.email.trim() || "mama@manualparamamas.pe",
        babyAgeRange: payload.babyAgeRange,
        acceptedSafetyCommitment: false,
        hasCalendarSubscription: false,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, user: newUser }));
    },
    []
  );

  const loginDemoMom = useCallback(() => {
    setState((prev) => ({
      ...prev,
      user: {
        id: "mom-demo-laura",
        name: "Laura",
        email: "laura@manualparamamas.pe",
        babyAgeRange: "6-9",
        acceptedSafetyCommitment: true,
        hasCalendarSubscription: false,
        createdAt: new Date().toISOString(),
      },
    }));
  }, []);

  const logoutMom = useCallback(() => {
    setState((prev) => ({ ...prev, user: null }));
  }, []);

  const acceptSafetyCommitment = useCallback(() => {
    setState((prev) => {
      if (!prev.user) return prev;
      return {
        ...prev,
        user: { ...prev.user, acceptedSafetyCommitment: true },
      };
    });
  }, []);

  const updateBabyAgeRange = useCallback((babyAgeRange: BabyAgeRange) => {
    setState((prev) => {
      if (!prev.user) return prev;
      return {
        ...prev,
        user: { ...prev.user, babyAgeRange },
      };
    });
  }, []);

  const toggleJuryMode = useCallback(() => {
    setState((prev) => ({ ...prev, juryMode: !prev.juryMode }));
  }, []);

  const resetDemoLimits = useCallback(() => {
    setState((prev) => ({
      ...prev,
      chatRemaining: SUBSCRIPTION_METRICS.chatDailyLimit,
      chatLastResetDate: getTodayDateString(),
      calendarFreeRemaining: SUBSCRIPTION_METRICS.calendarFreeUses,
      user: prev.user
        ? { ...prev.user, hasCalendarSubscription: false }
        : prev.user,
    }));
  }, []);

  const sendAiChatQuestion = useCallback(
    (question: string): { ok: boolean; error?: string } => {
      const trimmed = question.trim();
      if (!trimmed) {
        return { ok: false, error: "Escribe tu consulta antes de enviar." };
      }

      const today = getTodayDateString();
      const effectiveRemaining =
        state.chatLastResetDate !== today
          ? SUBSCRIPTION_METRICS.chatDailyLimit
          : state.chatRemaining;

      const ageRange: BabyAgeRange = state.user?.babyAgeRange ?? "6-9";
      const triage = generateContextualAiReply(trimmed, ageRange);

      // Si NO es emergencia roja (bypassQuota), sí exigimos cuota disponible
      if (!triage.bypassQuota && triage.countsTowardLimit && effectiveRemaining <= 0) {
        return {
          ok: false,
          error:
            "Alcanzaste el límite de 3 consultas diarias gratuitas. Vuelve mañana para continuar (las alertas de emergencia siempre están libres).",
        };
      }

      const nowLabel = new Date().toLocaleTimeString("es-PE", {
        hour: "2-digit",
        minute: "2-digit",
      });

      const userMessage: AiChatMessage = {
        id: `msg-u-${Date.now()}`,
        role: "user",
        content: trimmed,
        timestamp: nowLabel,
      };
      const assistantMessage: AiChatMessage = {
        id: `msg-a-${Date.now() + 1}`,
        role: "assistant",
        content: triage.reply,
        timestamp: nowLabel,
        disclaimerIncluded: true,
        triageLevel: triage.triageLevel,
        suggestedRecipeTitle: triage.suggestedRecipeTitle,
      };

      setState((prev) => ({
        ...prev,
        chatRemaining: triage.countsTowardLimit
          ? Math.max(0, effectiveRemaining - 1)
          : effectiveRemaining,
        chatLastResetDate: today,
        chatMessages: [...prev.chatMessages, userMessage, assistantMessage],
      }));

      return { ok: true };
    },
    [state.chatLastResetDate, state.chatRemaining, state.user?.babyAgeRange]
  );

  const generateCalendarWithAi = useCallback(
    (
      notes: string,
      focus: CalendarFocusOption
    ): { ok: boolean; requiresUpgrade?: boolean } => {
      const isSubscribed = state.user?.hasCalendarSubscription ?? false;
      if (!isSubscribed && state.calendarFreeRemaining <= 0) {
        return { ok: false, requiresUpgrade: true };
      }

      const generated = parseNotesToCalendarBlocks(
        notes,
        focus,
        state.user?.babyAgeRange
      );
      setState((prev) => ({
        ...prev,
        calendarFreeRemaining: isSubscribed
          ? prev.calendarFreeRemaining
          : Math.max(0, prev.calendarFreeRemaining - 1),
        calendarBlocks: generated,
      }));

      return { ok: true };
    },
    [
      state.calendarFreeRemaining,
      state.user?.babyAgeRange,
      state.user?.hasCalendarSubscription,
    ]
  );

  const activateCalendarSubscription = useCallback(() => {
    setState((prev) => ({
      ...prev,
      user: prev.user
        ? { ...prev.user, hasCalendarSubscription: true }
        : {
            id: "mom-sub-demo",
            name: "Laura",
            email: "laura@manualparamamas.pe",
            babyAgeRange: "6-9",
            acceptedSafetyCommitment: true,
            hasCalendarSubscription: true,
            createdAt: new Date().toISOString(),
          },
    }));
  }, []);

  const resetCalendarToExample = useCallback(() => {
    setState((prev) => ({
      ...prev,
      calendarBlocks: INITIAL_CALENDAR_BLOCKS,
    }));
  }, []);

  const toggleCalendarBlock = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      calendarBlocks: prev.calendarBlocks.map((block) =>
        block.id === id ? { ...block, completed: !block.completed } : block
      ),
    }));
  }, []);

  const simulateCalendarDemoProgress = useCallback(() => {
    const completedCount = Math.ceil(INITIAL_CALENDAR_BLOCKS.length / 2);
    setState((prev) => ({
      ...prev,
      calendarBlocks: INITIAL_CALENDAR_BLOCKS.map((block, index) => ({
        ...block,
        completed: index < completedCount,
      })),
    }));
  }, []);

  const createForumPost = useCallback(
    (payload: {
      title: string;
      content: string;
      category: ForumPost["category"];
    }) => {
      const authorName = state.user?.name ?? "Mamá de la comunidad";
      const newPost: ForumPost = {
        id: `post-${Date.now()}`,
        authorName,
        authorGroup: "Comunidad verificada",
        timeAgo: "Justo ahora",
        category: payload.category,
        title: payload.title.trim(),
        content: payload.content.trim(),
        likes: 0,
        likedByMe: false,
        comments: [],
      };
      setState((prev) => ({
        ...prev,
        posts: [newPost, ...prev.posts],
      }));
    },
    [state.user?.name]
  );

  const toggleLikePost = useCallback((postId: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((post) => {
        if (post.id !== postId) return post;
        const nextLiked = !post.likedByMe;
        return {
          ...post,
          likedByMe: nextLiked,
          likes: nextLiked ? post.likes + 1 : Math.max(0, post.likes - 1),
        };
      }),
    }));
  }, []);

  const addCommentToPost = useCallback(
    (postId: string, content: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;
      const authorName = state.user?.name ?? "Laura";
      setState((prev) => ({
        ...prev,
        posts: prev.posts.map((post) => {
          if (post.id !== postId) return post;
          return {
            ...post,
            comments: [
              ...post.comments,
              {
                id: `c-${Date.now()}`,
                authorName,
                timeAgo: "Justo ahora",
                content: trimmed,
              },
            ],
          };
        }),
      }));
    },
    [state.user?.name]
  );

  const reportPost = useCallback((postId: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((post) =>
        post.id === postId ? { ...post, reported: true } : post
      ),
    }));
  }, []);

  const bookMeetingTicket = useCallback(
    (payload: {
      event: MeetingEvent;
      attendeeName: string;
      attendeeEmail: string;
      quantity: number;
      includeChildcare: boolean;
      paymentMethod: TicketBooking["paymentMethod"];
    }): TicketBooking => {
      const totals = calculateTicketTotals(
        payload.event,
        payload.quantity,
        payload.includeChildcare
      );
      const booking: TicketBooking = {
        id: `bk-${Date.now()}`,
        eventSlug: payload.event.slug,
        eventTitle: payload.event.title,
        attendeeName: payload.attendeeName.trim(),
        attendeeEmail: payload.attendeeEmail.trim(),
        quantity: payload.quantity,
        includeChildcare: payload.includeChildcare,
        ticketSubtotal: totals.ticketSubtotal,
        childcareTotal: totals.childcareTotal,
        totalPaid: totals.totalPaid,
        paymentMethod: payload.paymentMethod,
        bookedAt: new Date().toISOString(),
        ticketCode: `MPM-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      };
      setState((prev) => ({
        ...prev,
        bookings: [booking, ...prev.bookings],
      }));
      return booking;
    },
    []
  );

  const value = useMemo<AppContextValue>(
    () => ({
      isHydrated,
      user: state.user,
      juryMode: state.juryMode,
      chatRemaining: state.chatRemaining,
      chatDailyLimit: SUBSCRIPTION_METRICS.chatDailyLimit,
      chatMessages: state.chatMessages,
      calendarFreeRemaining: state.calendarFreeRemaining,
      calendarFreeLimit: SUBSCRIPTION_METRICS.calendarFreeUses,
      calendarBlocks: state.calendarBlocks,
      posts: state.posts,
      bookings: state.bookings,
      registerMom,
      loginDemoMom,
      logoutMom,
      acceptSafetyCommitment,
      updateBabyAgeRange,
      toggleJuryMode,
      resetDemoLimits,
      sendAiChatQuestion,
      generateCalendarWithAi,
      activateCalendarSubscription,
      resetCalendarToExample,
      toggleCalendarBlock,
      simulateCalendarDemoProgress,
      createForumPost,
      toggleLikePost,
      addCommentToPost,
      reportPost,
      bookMeetingTicket,
    }),
    [
      isHydrated,
      state,
      registerMom,
      loginDemoMom,
      logoutMom,
      acceptSafetyCommitment,
      updateBabyAgeRange,
      toggleJuryMode,
      resetDemoLimits,
      sendAiChatQuestion,
      generateCalendarWithAi,
      activateCalendarSubscription,
      resetCalendarToExample,
      toggleCalendarBlock,
      simulateCalendarDemoProgress,
      createForumPost,
      toggleLikePost,
      addCommentToPost,
      reportPost,
      bookMeetingTicket,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext debe usarse dentro de AppProvider.");
  }
  return ctx;
}
