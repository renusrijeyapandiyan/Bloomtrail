package CampaignTracker.controller;

import CampaignTracker.entity.Campaign;
import CampaignTracker.service.CampaignService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/campaigns")
public class CampaignController {
    private final CampaignService service;

    public CampaignController(CampaignService service) { this.service = service; }

    @GetMapping public List<Campaign> list() { return service.list(); }
    @GetMapping("/{id}") public Campaign get(@PathVariable Long id) { return service.get(id); }

    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public Campaign create(@Valid @RequestBody Campaign c) { return service.create(c); }

    @PutMapping("/{id}")
    public Campaign update(@PathVariable Long id, @Valid @RequestBody Campaign c) { return service.update(id, c); }

    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) { service.delete(id); }
}
