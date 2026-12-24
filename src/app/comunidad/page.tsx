"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Flag,
  Heart,
  MessageCircle,
  Plus,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { SafetyGuard } from "@/components/layout/SafetyGuard";
import { useAppContext } from "@/context/AppContext";
import { WHATSAPP_OFFICIAL_CHANNEL } from "@/data/community";
import { MEETINGS_DATA } from "@/data/events";
import { formatPEN } from "@/lib/pricing";
import type { ForumPost } from "@/types";

export default function ComunidadPage() {
  const { posts, createForumPost, toggleLikePost, addCommentToPost, reportPost } =
    useAppContext();

  const [selectedCategory, setSelectedCategory] = useState<
    "Todas" | ForumPost["category"]
  >("Todas");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newCategory, setNewCategory] =
    useState<ForumPost["category"]>("Conversación");

  const [openCommentsFor, setOpenCommentsFor] = useState<Record<string, boolean>>(
    {}
  );
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [showWhatsappModal, setShowWhatsappModal] = useState(false);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "Todas") return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    createForumPost({
      title: newTitle,
      content: newContent,
      category: newCategory,
    });
    setNewTitle("");
    setNewContent("");
    setShowCreateModal(false);
  };

  const handleAddComment = (postId: string) => {
    const text = commentInputs[postId] ?? "";
    if (!text.trim()) return;
    addCommentToPost(postId, text);
    setCommentInputs((prev) => ({ ...prev, [postId]: "" }));
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <SafetyGuard>
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
          {/* Cabecera */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold tracking-wider text-rose-700 uppercase">
                Un espacio para escucharnos
              </span>
              <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
                Comunidad
              </h1>
              <p className="mt-1 text-sm text-slate-700">
                Comparte, pregunta y conoce a otras mamás en un espacio
                respetuoso y moderado.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#F27D63] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#e4684d]"
            >
              <Plus className="h-4 w-4" />
              Crear publicación
            </button>
          </div>

          {/* Filtros tipo segmented control */}
          <div className="mt-6 inline-flex flex-wrap gap-3 rounded-2xl border border-stone-200/80 bg-stone-50/80 p-1.5 shadow-2xs">
            {(["Todas", "Conversación", "Consejo", "Moderación"] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-xl border px-4 py-2 text-xs font-bold transition-all duration-200 ${
                    selectedCategory === cat
                      ? "border-[#2E6F65]/60 bg-white text-[#2E6F65] shadow-sm"
                      : "border-transparent bg-transparent text-slate-700 hover:border-stone-200 hover:bg-white/80"
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {/* Layout 2 columnas: Feed + Barra lateral de Meetings */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Feed del foro */}
            <div className="space-y-4 lg:col-span-7">
              {filteredPosts.map((post) => {
                const isCommentsOpen = !!openCommentsFor[post.id];
                return (
                  <article
                    key={post.id}
                    className="rounded-3xl border border-stone-200/80 bg-white/95 p-5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fdeee8] text-sm font-extrabold text-[#c94e36]">
                          {post.authorName.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">
                            {post.authorName}
                          </p>
                          <p className="text-xs text-slate-600">
                            {post.authorGroup} · {post.timeAgo}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          post.category === "Moderación"
                            ? "bg-amber-50 text-amber-800"
                            : post.category === "Consejo"
                            ? "bg-purple-50 text-purple-800"
                            : "bg-emerald-50 text-emerald-800"
                        }`}
                      >
                        {post.category}
                      </span>
                    </div>

                    <h2 className="mt-4 text-base font-extrabold text-slate-900">
                      {post.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {post.content}
                    </p>

                    {post.category === "Moderación" && (
                      <div className="mt-3">
                        <Link
                          href="/politicas"
                          className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
                        >
                          Leer reglas de comunidad
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-3 text-xs font-semibold text-slate-600">
                      <button
                        type="button"
                        onClick={() => toggleLikePost(post.id)}
                        className={`inline-flex items-center gap-1.5 transition ${
                          post.likedByMe
                            ? "text-[#F27D63]"
                            : "hover:text-slate-900"
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            post.likedByMe ? "fill-[#F27D63]" : ""
                          }`}
                        />
                        Me gusta ({post.likes})
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenCommentsFor((prev) => ({
                            ...prev,
                            [post.id]: !prev[post.id],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 hover:text-slate-900"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Comentar ({post.comments.length})
                      </button>

                      <button
                        type="button"
                        disabled={post.reported}
                        onClick={() => reportPost(post.id)}
                        className={`ml-auto inline-flex items-center gap-1.5 ${
                          post.reported
                            ? "text-amber-700"
                            : "hover:text-rose-700"
                        }`}
                      >
                        <Flag className="h-3.5 w-3.5" />
                        {post.reported ? "Reportado para revisión" : "Reportar"}
                      </button>
                    </div>

                    {isCommentsOpen && (
                      <div className="mt-4 space-y-3 rounded-2xl bg-slate-50/80 p-4">
                        {post.comments.length === 0 ? (
                          <p className="text-xs text-slate-600">
                            Aún no hay comentarios. Sé la primera en responder con
                            empatía.
                          </p>
                        ) : (
                          post.comments.map((comment) => (
                            <div
                              key={comment.id}
                              className="rounded-xl bg-white p-3 text-xs shadow-2xs"
                            >
                              <div className="flex items-center justify-between font-bold text-slate-800">
                                <span>{comment.authorName}</span>
                                <span className="font-normal text-slate-500">
                                  {comment.timeAgo}
                                </span>
                              </div>
                              <p className="mt-1 text-slate-700">
                                {comment.content}
                              </p>
                            </div>
                          ))
                        )}

                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={commentInputs[post.id] ?? ""}
                            onChange={(e) =>
                              setCommentInputs((prev) => ({
                                ...prev,
                                [post.id]: e.target.value,
                              }))
                            }
                            placeholder="Escribe un comentario respetuoso..."
                            className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#F27D63]"
                          />
                          <button
                            type="button"
                            onClick={() => handleAddComment(post.id)}
                            className="inline-flex items-center gap-1 rounded-xl bg-[#F27D63] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#e4684d]"
                          >
                            <Send className="h-3.5 w-3.5" />
                            Enviar
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Barra lateral: WhatsApp + 5 Meetings */}
            <aside className="space-y-4 lg:col-span-5">
              <div className="rounded-3xl border border-rose-100 bg-white/95 p-5 shadow-xs sm:p-6">
                <span className="inline-flex rounded-full bg-rose-50 px-3 py-1 text-[10px] font-bold tracking-wider text-rose-700 uppercase">
                  Avisos y experiencias
                </span>
                <h2 className="mt-2 text-xl font-extrabold text-slate-900">
                  Próximas reuniones
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  Únete al canal oficial de WhatsApp o reserva tu entrada a
                  nuestros meetings presenciales e híbridos.
                </p>

                {/* Canal oficial WhatsApp */}
                <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
                    <ShieldCheck className="h-4 w-4 text-emerald-700" />
                    {WHATSAPP_OFFICIAL_CHANNEL.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {WHATSAPP_OFFICIAL_CHANNEL.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowWhatsappModal(true)}
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
                  >
                    Unirme al canal de WhatsApp
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Lista de los 5 Meetings */}
                <div className="mt-5 space-y-3">
                  {MEETINGS_DATA.map((meeting) => (
                    <div
                      key={meeting.id}
                      className="rounded-2xl border border-purple-100 bg-gradient-to-br from-[#faf7fe] to-[#fff9f7] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold tracking-wider text-purple-700 uppercase">
                          {meeting.categoryLabel}
                        </span>
                        {meeting.badge && (
                          <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-slate-700 shadow-2xs">
                            {meeting.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-1 text-sm font-extrabold text-slate-900">
                        {meeting.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-700">
                        {meeting.subtitle}
                      </p>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
                        <Calendar className="h-3.5 w-3.5 text-[#F27D63]" />
                        {meeting.nextDate}
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-base font-extrabold text-slate-900">
                          {formatPEN(meeting.pricePerPerson)}
                        </span>
                        <Link
                          href={`/eventos/${meeting.slug}`}
                          className="rounded-full border border-purple-200 bg-white px-3.5 py-1.5 text-xs font-bold text-purple-800 shadow-2xs transition hover:bg-purple-600 hover:text-white"
                        >
                          Ver experiencia
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </main>
      </SafetyGuard>

      {/* Modal Crear Publicación */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">
                Crear publicación
              </h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-800">
                  Categoría
                </label>
                <select
                  value={newCategory}
                  onChange={(e) =>
                    setNewCategory(e.target.value as ForumPost["category"])
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900"
                >
                  <option value="Conversación">Conversación</option>
                  <option value="Consejo">Consejo</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800">
                  Título
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ej. ¿Cómo manejan las siestas fuera de casa?"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#F27D63]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800">
                  Tu experiencia o pregunta
                </label>
                <textarea
                  rows={4}
                  required
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Comparte desde el respeto. Recuerda evitar datos personales o diagnósticos médicos."
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#F27D63]"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-full border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#F27D63] px-5 py-2 text-xs font-bold text-white hover:bg-[#e4684d]"
                >
                  Publicar ahora
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Canal WhatsApp */}
      {showWhatsappModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
            <h3 className="text-lg font-extrabold text-slate-900">
              Canal Oficial de WhatsApp
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              En este MVP, los avisos de fecha, hora y lugar de los meetings se
              envían por canal de difusión oficial para proteger tu privacidad
              (tu número nunca es visible para otras participantes).
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowWhatsappModal(false)}
                className="rounded-full bg-emerald-600 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
              >
                ¡Entendido!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
