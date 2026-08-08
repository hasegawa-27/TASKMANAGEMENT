package com.taskmanagement.backend.card;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CardRepository extends JpaRepository<Card, UUID> {

    List<Card> findAllByOrderByListIdAscPositionAsc();

    List<Card> findAllByListIdOrderByPositionAsc(ListId listId);

    @Query("SELECT c FROM Card c WHERE LOWER(c.title) LIKE LOWER(CONCAT('%', :keyword, '%')) "
            + "OR LOWER(c.description) LIKE LOWER(CONCAT('%', :keyword, '%')) "
            + "ORDER BY c.listId ASC, c.position ASC")
    List<Card> searchByKeyword(@Param("keyword") String keyword);

    @Query("SELECT MAX(c.position) FROM Card c WHERE c.listId = :listId")
    Optional<Integer> findMaxPositionByListId(@Param("listId") ListId listId);
}
