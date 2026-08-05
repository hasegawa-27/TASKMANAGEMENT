package com.taskmanagement.backend.card;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CardRepository extends JpaRepository<Card, UUID> {

    List<Card> findAllByOrderByListIdAscPositionAsc();

    @Query("SELECT c FROM Card c WHERE LOWER(c.title) LIKE LOWER(CONCAT('%', :keyword, '%')) "
            + "OR LOWER(c.description) LIKE LOWER(CONCAT('%', :keyword, '%')) "
            + "ORDER BY c.listId ASC, c.position ASC")
    List<Card> searchByKeyword(@Param("keyword") String keyword);
}
