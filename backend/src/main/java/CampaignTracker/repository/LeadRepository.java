package CampaignTracker.repository;

import CampaignTracker.entity.Lead;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface LeadRepository extends JpaRepository<Lead, Long> {
    Optional<Lead> findByIdAndBusinessId(Long id, Long businessId);
    void deleteByBusinessId(Long businessId);

    @Query("""
        SELECT l FROM Lead l
        WHERE l.businessId = :bid
          AND (:q IS NULL OR LOWER(l.name) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(l.email) LIKE LOWER(CONCAT('%', :q, '%'))
               OR l.phone LIKE CONCAT('%', :q, '%'))
          AND (:status IS NULL OR l.status = :status)
        ORDER BY l.id DESC
        """)
    List<Lead> search(@Param("bid") Long bid, @Param("q") String q, @Param("status") String status);
}
