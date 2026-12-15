package CampaignTracker.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private String name;
    @Column(unique = true, nullable = false) private String email;
    @Column(nullable = false) private String passwordHash;
    private String phone;
    private String role = "OWNER";
    @Column(name = "business_id", nullable = false) private Long businessId;

    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String v) { name = v; }
    public String getEmail() { return email; }
    public void setEmail(String v) { email = v; }
    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String v) { passwordHash = v; }
    public String getPhone() { return phone; }
    public void setPhone(String v) { phone = v; }
    public String getRole() { return role; }
    public Long getBusinessId() { return businessId; }
    public void setBusinessId(Long v) { businessId = v; }
}
