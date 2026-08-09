package com.taskmanagement.backend.card;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.taskmanagement.backend.TestcontainersConfiguration;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@Import(TestcontainersConfiguration.class)
@SpringBootTest
@AutoConfigureMockMvc
class CardControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private CardRepository cardRepository;

    private final ObjectMapper objectMapper = new ObjectMapper().registerModule(new JavaTimeModule());

    @AfterEach
    void cleanUp() {
        cardRepository.deleteAll();
    }

    private Card seedCard(ListId listId, Integer position) {
        OffsetDateTime now = OffsetDateTime.now();
        return cardRepository.save(
                new Card("タイトル", "説明", listId, Priority.MEDIUM, null, position, now, now));
    }

    @Test
    void updateCard_persistsAllFields() throws Exception {
        Card card = seedCard(ListId.TODO, 0);

        String body = objectMapper.writeValueAsString(new CardUpdateRequest(
                "新しいタイトル", "新しい説明", Priority.HIGH, LocalDate.of(2026, 9, 1)));

        mockMvc.perform(put("/api/cards/{id}", card.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("新しいタイトル"))
                .andExpect(jsonPath("$.priority").value("HIGH"))
                .andExpect(jsonPath("$.dueDate").value("2026-09-01"));

        Card updated = cardRepository.findById(card.getId()).orElseThrow();
        assertThat(updated.getTitle()).isEqualTo("新しいタイトル");
        assertThat(updated.getDescription()).isEqualTo("新しい説明");
        assertThat(updated.getPriority()).isEqualTo(Priority.HIGH);
        assertThat(updated.getDueDate()).isEqualTo(LocalDate.of(2026, 9, 1));
        assertThat(updated.getCreatedAt()).isEqualTo(card.getCreatedAt());
        assertThat(updated.getUpdatedAt()).isAfter(card.getCreatedAt());
    }

    @Test
    void updateCard_unknownId_returns404() throws Exception {
        String body = objectMapper.writeValueAsString(
                new CardUpdateRequest("タイトル", null, Priority.LOW, null));

        mockMvc.perform(put("/api/cards/{id}", UUID.randomUUID())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isNotFound());
    }

    @Test
    void moveCard_reorderWithinSameList_reindexesSiblings() throws Exception {
        Card first = seedCard(ListId.TODO, 0);
        Card second = seedCard(ListId.TODO, 1);
        Card third = seedCard(ListId.TODO, 2);

        String body = objectMapper.writeValueAsString(new CardMoveRequest(ListId.TODO, 0));

        mockMvc.perform(patch("/api/cards/{id}/move", third.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)));

        List<Card> reordered = cardRepository.findAllByListIdOrderByPositionAsc(ListId.TODO);
        assertThat(reordered).extracting(Card::getId)
                .containsExactly(third.getId(), first.getId(), second.getId());
        assertThat(reordered).extracting(Card::getPosition).containsExactly(0, 1, 2);
    }

    @Test
    void moveCard_crossListMove_reindexesBothLists() throws Exception {
        Card todoFirst = seedCard(ListId.TODO, 0);
        Card todoSecond = seedCard(ListId.TODO, 1);
        Card doneFirst = seedCard(ListId.DONE, 0);

        String body = objectMapper.writeValueAsString(new CardMoveRequest(ListId.DONE, 0));

        mockMvc.perform(patch("/api/cards/{id}/move", todoFirst.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk());

        List<Card> todoRemaining = cardRepository.findAllByListIdOrderByPositionAsc(ListId.TODO);
        assertThat(todoRemaining).extracting(Card::getId).containsExactly(todoSecond.getId());
        assertThat(todoRemaining).extracting(Card::getPosition).containsExactly(0);

        List<Card> doneCards = cardRepository.findAllByListIdOrderByPositionAsc(ListId.DONE);
        assertThat(doneCards).extracting(Card::getId)
                .containsExactly(todoFirst.getId(), doneFirst.getId());
        assertThat(doneCards).extracting(Card::getPosition).containsExactly(0, 1);

        Card moved = cardRepository.findById(todoFirst.getId()).orElseThrow();
        assertThat(moved.getListId()).isEqualTo(ListId.DONE);
    }

    @Test
    void moveCard_unknownId_returns404() throws Exception {
        String body = objectMapper.writeValueAsString(new CardMoveRequest(ListId.TODO, 0));

        mockMvc.perform(patch("/api/cards/{id}/move", UUID.randomUUID())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isNotFound());
    }

    @Test
    void deleteCard_removesCardAndReindexesSiblings() throws Exception {
        Card first = seedCard(ListId.TODO, 0);
        Card second = seedCard(ListId.TODO, 1);
        Card third = seedCard(ListId.TODO, 2);

        mockMvc.perform(delete("/api/cards/{id}", second.getId()))
                .andExpect(status().isNoContent());

        assertThat(cardRepository.findById(second.getId())).isEmpty();

        List<Card> remaining = cardRepository.findAllByListIdOrderByPositionAsc(ListId.TODO);
        assertThat(remaining).extracting(Card::getId).containsExactly(first.getId(), third.getId());
        assertThat(remaining).extracting(Card::getPosition).containsExactly(0, 1);
    }

    @Test
    void deleteCard_unknownId_returns404() throws Exception {
        mockMvc.perform(delete("/api/cards/{id}", UUID.randomUUID()))
                .andExpect(status().isNotFound());
    }
}
