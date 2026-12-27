"use client";

import { useState, type MouseEvent } from "react";

export function useEcosystemCard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function openModal() {
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  function handleCardClick(event: MouseEvent<HTMLDivElement>) {
    if ((event.target as Element | null)?.closest("button, a")) return;
    if (window.getSelection()?.toString()) return;
    setIsModalOpen(true);
  }

  return {
    isModalOpen,
    openModal,
    closeModal,
    handleCardClick,
  };
}
