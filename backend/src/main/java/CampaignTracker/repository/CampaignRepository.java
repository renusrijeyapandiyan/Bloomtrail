package CampaignTracker.repository;

import CampaignTracker.entity.Campaign;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CampaignRepository extends JpaRepository<Campaign, Long> {
    List<Campaign> findByBusinessIdOrderByIdDesc(Long businessId);
    Optional<Campaign> findByIdAndBusinessId(Long id, Long businessId);
    void deleteByBusinessId(Long businessId);
}
