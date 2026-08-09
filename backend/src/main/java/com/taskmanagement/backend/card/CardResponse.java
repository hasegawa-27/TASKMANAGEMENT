package com.taskmanagement.backend.card;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.UUID;

public record CardResponse(
        UUID id,
        String title,
        String description,
        ListId listId,
        Priority priority,
        LocalDate dueDate,
        Integer position,
        OffsetDateTime createdAt,
        OffsetDateTime updatedAt) {

    static CardResponse from(Card card) {
        return new CardResponse(
                card.getId(),
                card.getTitle(),
                card.getDescription(),
                card.getListId(),
                card.getPriority(),
                card.getDueDate(),
                card.getPosition(),
                card.getCreatedAt(),
                card.getUpdatedAt());
    }
}
