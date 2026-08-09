package com.taskmanagement.backend.card;

import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class CardService {

    private final CardRepository cardRepository;

    public CardService(CardRepository cardRepository) {
        this.cardRepository = cardRepository;
    }

    @Transactional
    public CardResponse updateContent(UUID id, CardUpdateRequest request) {
        Card card = findCardOrThrow(id);
        card.updateContent(request.title(), request.description(), request.priority(), request.dueDate(),
                OffsetDateTime.now());
        return CardResponse.from(card);
    }

    @Transactional
    public void deleteCard(UUID id) {
        Card card = findCardOrThrow(id);
        ListId listId = card.getListId();
        List<Card> siblings = new ArrayList<>(cardRepository.findAllByListIdOrderByPositionAsc(listId));
        siblings.removeIf(c -> c.getId().equals(id));
        cardRepository.delete(card);
        reindexAll(siblings);
    }

    @Transactional
    public List<CardResponse> moveCard(UUID id, CardMoveRequest request) {
        Card moving = findCardOrThrow(id);
        ListId sourceListId = moving.getListId();
        ListId targetListId = request.listId();
        OffsetDateTime now = OffsetDateTime.now();

        if (sourceListId == targetListId) {
            List<Card> siblings = new ArrayList<>(cardRepository.findAllByListIdOrderByPositionAsc(sourceListId));
            siblings.removeIf(c -> c.getId().equals(id));
            int clamped = clamp(request.position(), siblings.size());
            siblings.add(clamped, moving);
            moving.moveTo(sourceListId, clamped, now);
            reindexAll(siblings);
        } else {
            List<Card> sourceSiblings = new ArrayList<>(cardRepository.findAllByListIdOrderByPositionAsc(sourceListId));
            sourceSiblings.removeIf(c -> c.getId().equals(id));
            reindexAll(sourceSiblings);

            List<Card> destSiblings = new ArrayList<>(cardRepository.findAllByListIdOrderByPositionAsc(targetListId));
            int clamped = clamp(request.position(), destSiblings.size());
            destSiblings.add(clamped, moving);
            moving.moveTo(targetListId, clamped, now);
            reindexAll(destSiblings);
        }

        return cardRepository.findAllByOrderByListIdAscPositionAsc().stream()
                .map(CardResponse::from)
                .toList();
    }

    private Card findCardOrThrow(UUID id) {
        return cardRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    private void reindexAll(List<Card> orderedCards) {
        for (int i = 0; i < orderedCards.size(); i++) {
            orderedCards.get(i).reindexPosition(i);
        }
    }

    private int clamp(int value, int size) {
        return Math.max(0, Math.min(value, size));
    }
}
