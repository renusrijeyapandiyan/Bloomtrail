
package CampaignTracker.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;

@Entity
@Table(name = "leads")
public class Lead {
    public Lead() {
        }
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Name is required")
    private String name;
    private String email;
    private String phone;
    private String source;
    private Long campaignId; // becomes a @ManyToOne Campaign in the Campaign module
    private String status = "New";
    private LocalDate followUpDate;

    public Long getId() {
    return id;
}

public void setId(Long id) {
    this.id = id;
}

public String getName() {
    return name;
}

public void setName(String name) {
    this.name = name;
}

public String getEmail() {
    return email;
}

public void setEmail(String email) {
    this.email = email;
}

public String getPhone() {
    return phone;
}

public void setPhone(String phone) {
    this.phone = phone;
}

public String getStatus() {
    return status;
}

public void setStatus(String status) {
    this.status = status;
}

@JsonProperty("followUp") // the React app sends/reads "followUp"
public LocalDate getFollowUpDate() {
    return followUpDate;
}

@JsonProperty("followUp")
public void setFollowUpDate(LocalDate followUpDate) {
    this.followUpDate = followUpDate;
}

public String getSource() { return source; }
public void setSource(String source) { this.source = source; }
public Long getCampaignId() { return campaignId; }
public void setCampaignId(Long campaignId) { this.campaignId = campaignId; }

    // Set by the server from the logged-in user. Never read from or sent to the client.
    @Column(name = "business_id", nullable = false)
    private Long businessId;
    @JsonIgnore public Long getBusinessId() { return businessId; }
    @JsonIgnore public void setBusinessId(Long b) { this.businessId = b; }

    private String interest;
    @Column(length = 1000) private String notes;
    @Column(name = "deal_value") private Double dealValue;
    @Column(name = "created_at") private LocalDate createdAt;
    public String getInterest() { return interest; }
    public void setInterest(String v) { this.interest = v; }
    public String getNotes() { return notes; }
    public void setNotes(String v) { this.notes = v; }
    @JsonProperty("value") public Double getDealValue() { return dealValue; }
    @JsonProperty("value") public void setDealValue(Double v) { this.dealValue = v; }
    public LocalDate getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDate v) { this.createdAt = v; }
}
