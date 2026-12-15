package CampaignTracker.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "businesses")
public class Business {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    private String name;
    public Business() {}
    public Business(String name) { this.name = name; }
    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String n) { this.name = n; }
}
