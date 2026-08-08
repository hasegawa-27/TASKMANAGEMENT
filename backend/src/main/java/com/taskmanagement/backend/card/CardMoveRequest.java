package com.taskmanagement.backend.card;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record CardMoveRequest(
        @NotNull ListId listId,
        @NotNull @Min(0) Integer position) {
}
