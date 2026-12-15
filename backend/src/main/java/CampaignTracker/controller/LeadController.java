package CampaignTracker.controller;

import CampaignTracker.entity.Lead;
import CampaignTracker.service.LeadService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leads")
public class LeadController {
    private final LeadService service;

    public LeadController(LeadService service) { this.service = service; }

    @GetMapping
    public List<Lead> list(@RequestParam(required = false) String q, @RequestParam(required = false) String status) {
        return service.search(q, status);
    }

    @GetMapping("/{id}")
    public Lead get(@PathVariable Long id) { return service.get(id); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Lead create(@Valid @RequestBody Lead lead) { return service.create(lead); }

    @PutMapping("/{id}")
    public Lead update(@PathVariable Long id, @Valid @RequestBody Lead lead) { return service.update(id, lead); }

    @PatchMapping("/{id}/status")
    public Lead status(@PathVariable Long id, @RequestBody Map<String, String> body) { return service.updateStatus(id, body.get("status")); }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}
