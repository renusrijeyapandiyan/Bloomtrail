package CampaignTracker.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;

@Entity
@Table(name = "campaigns")
public class Campaign {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Campaign name is required")
    private String name;
    private String channel;
    private Double budget = 0.0;

    @Column(name = "start_date")
    private LocalDate startDate;
    @Column(name = "end_date")
    private LocalDate endDate;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getChannel() { return channel; }
    public void setChannel(String channel) { this.channel = channel; }
    public Double getBudget() { return budget; }
    public void setBudget(Double budget) { this.budget = budget; }
    @JsonProperty("start") public LocalDate getStartDate() { return startDate; }
    @JsonProperty("start") public void setStartDate(LocalDate d) { this.startDate = d; }
    @JsonProperty("end") public LocalDate getEndDate() { return endDate; }
    @JsonProperty("end") public void setEndDate(LocalDate d) { this.endDate = d; }

    // Set by the server from the logged-in user. Never read from or sent to the client.
    @Column(name = "business_id", nullable = false)
    private Long businessId;
    @JsonIgnore public Long getBusinessId() { return businessId; }
    @JsonIgnore public void setBusinessId(Long b) { this.businessId = b; }
}
