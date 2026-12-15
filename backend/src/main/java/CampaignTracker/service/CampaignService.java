package CampaignTracker.service;

import CampaignTracker.entity.Campaign;
import CampaignTracker.repository.CampaignRepository;
import CampaignTracker.security.AuthContext;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
public class CampaignService {
    private final CampaignRepository repo;
    public CampaignService(CampaignRepository repo) { this.repo = repo; }

    public List<Campaign> list() { return repo.findByBusinessIdOrderByIdDesc(AuthContext.businessId()); }

    public Campaign get(Long id) {
        return repo.findByIdAndBusinessId(id, AuthContext.businessId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Campaign " + id + " not found"));
    }

    public Campaign create(Campaign c) { c.setId(null); c.setBusinessId(AuthContext.businessId()); return repo.save(c); }

    public Campaign update(Long id, Campaign in) {
        Campaign c = get(id);
        c.setName(in.getName()); c.setChannel(in.getChannel()); c.setBudget(in.getBudget());
        c.setStartDate(in.getStartDate()); c.setEndDate(in.getEndDate());
        return repo.save(c);
    }

    public void delete(Long id) { repo.delete(get(id)); }
}
