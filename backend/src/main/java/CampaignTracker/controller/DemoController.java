package CampaignTracker.controller;

import CampaignTracker.service.DemoDataService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import java.util.Map;

@RestController
@RequestMapping("/api/demo")
public class DemoController {
    private final DemoDataService demo;
    public DemoController(DemoDataService demo) { this.demo = demo; }

    @PostMapping("/seed")
    public Map<String, Integer> seed(@RequestParam(defaultValue = "false") boolean reset) { return demo.seed(reset); }
}
