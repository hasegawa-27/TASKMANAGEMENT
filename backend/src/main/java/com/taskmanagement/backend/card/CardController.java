package com.taskmanagement.backend.card;

import jakarta.validation.Valid;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/cards")
public class CardController {

    private final CardRepository cardRepository;
    private final CardService cardService;

    public CardController(CardRepository cardRepository, CardService cardService) {
        this.cardRepository = cardRepository;
        this.cardService = cardService;
    }

    @GetMapping
    public List<CardResponse> getCards(@RequestParam(required = false) String keyword) {
        List<Card> cards = (keyword == null || keyword.isBlank())
                ? cardRepository.findAllByOrderByListIdAscPositionAsc()
                : cardRepository.searchByKeyword(keyword);
        return cards.stream()
                .map(CardResponse::from)
                .toList();
    }

    @GetMapping("/{id}")
    public CardResponse getCard(@PathVariable UUID id) {
        return cardRepository.findById(id)
                .map(CardResponse::from)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CardResponse createCard(@Valid @RequestBody CardCreateRequest request) {
        int nextPosition = cardRepository.findMaxPositionByListId(request.listId())
                .map(position -> position + 1)
                .orElse(0);
        Priority priority = request.priority() != null ? request.priority() : Priority.MEDIUM;
        OffsetDateTime now = OffsetDateTime.now();
        Card card = new Card(
                request.title(), request.description(), request.listId(), priority, request.dueDate(),
                nextPosition, now, now);
        return CardResponse.from(cardRepository.save(card));
    }

    @PutMapping("/{id}")
    public CardResponse updateCard(@PathVariable UUID id, @Valid @RequestBody CardUpdateRequest request) {
        return cardService.updateContent(id, request);
    }

    @PatchMapping("/{id}/move")
    public List<CardResponse> moveCard(@PathVariable UUID id, @Valid @RequestBody CardMoveRequest request) {
        return cardService.moveCard(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCard(@PathVariable UUID id) {
        cardService.deleteCard(id);
    }
}
