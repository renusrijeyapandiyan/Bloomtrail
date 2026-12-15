package CampaignTracker.service;

import CampaignTracker.entity.Lead;
import CampaignTracker.repository.LeadRepository;
import CampaignTracker.security.AuthContext;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

/** Every query is scoped to the logged-in user's business, so one business can never see another's leads. */
@Service
public class LeadService {
    private final LeadRepository repo;
    public LeadService(LeadRepository repo) { this.repo = repo; }

    public List<Lead> search(String q, String status) {
        return repo.search(AuthContext.businessId(), blankToNull(q), blankToNull(status));
    }

    public Lead get(Long id) {
        return repo.findByIdAndBusinessId(id, AuthContext.businessId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Lead " + id + " not found"));
    }

    public Lead create(Lead lead) {
        lead.setId(null);
        lead.setBusinessId(AuthContext.businessId());
        if (lead.getCreatedAt() == null) lead.setCreatedAt(java.time.LocalDate.now());
        return repo.save(lead);
    }

    public Lead update(Long id, Lead in) {
        Lead lead = get(id);
        lead.setName(in.getName()); lead.setEmail(in.getEmail()); lead.setPhone(in.getPhone());
        lead.setSource(in.getSource()); lead.setCampaignId(in.getCampaignId());
        lead.setStatus(in.getStatus()); lead.setFollowUpDate(in.getFollowUpDate());
        lead.setInterest(in.getInterest()); lead.setNotes(in.getNotes()); lead.setDealValue(in.getDealValue());
        return repo.save(lead);
    }

    public Lead updateStatus(Long id, String status) { Lead l = get(id); l.setStatus(status); return repo.save(l); }
    public void delete(Long id) { repo.delete(get(id)); }
    private String blankToNull(String s) { return s == null || s.isBlank() ? null : s.trim(); }
}
