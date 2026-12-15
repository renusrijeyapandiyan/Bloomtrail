package CampaignTracker.config;

import CampaignTracker.entity.*;
import CampaignTracker.repository.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

/**
 * Creates a demo business with realistic campaigns and leads on first start, so the app looks "in use".
 * Login: demo@sunriseboutique.com / demo1234. Turn off with app.seed-demo-data=false.
 */
@Component
public class DataSeeder implements CommandLineRunner {
    static final String EMAIL = "demo@sunriseboutique.com";

    private final UserRepository users; private final BusinessRepository businesses;
    private final CampaignRepository campaigns; private final LeadRepository leads;
    private final PasswordEncoder encoder; private final boolean enabled;

    public DataSeeder(UserRepository users, BusinessRepository businesses, CampaignRepository campaigns,
                      LeadRepository leads, PasswordEncoder encoder, @Value("${app.seed-demo-data:true}") boolean enabled) {
        this.users = users; this.businesses = businesses; this.campaigns = campaigns; this.leads = leads;
        this.encoder = encoder; this.enabled = enabled;
    }

    @Override
    public void run(String... args) {
        if (!enabled || users.existsByEmail(EMAIL)) return;
        Business b = businesses.save(new Business("Sunrise Boutique"));
        User u = new User();
        u.setName("Meera Krishnan"); u.setEmail(EMAIL); u.setPhone("98400 12345");
        u.setPasswordHash(encoder.encode("demo1234")); u.setBusinessId(b.getId());
        users.save(u);

        LocalDate t = LocalDate.now();
        Object[][] defs = {
            {"Pongal Special Offer", "Instagram", 6000.0, -75, -45},
            {"Summer Collection Launch", "Facebook Ads", 9500.0, -40, 20},
            {"Google Local Search", "Google Ads", 7000.0, -60, 30},
            {"Customer Loyalty Broadcast", "WhatsApp", 1500.0, -25, 15},
            {"Refer a Friend Rewards", "Referral", 1000.0, -50, 40},
            {"Wedding Season Preview", "Instagram", 4000.0, 10, 60},
        };
        List<Campaign> camps = new ArrayList<>();
        for (Object[] d : defs) {
            Campaign c = new Campaign();
            c.setName((String) d[0]); c.setChannel((String) d[1]); c.setBudget((Double) d[2]);
            c.setStartDate(t.plusDays((int) d[3])); c.setEndDate(t.plusDays((int) d[4])); c.setBusinessId(b.getId());
            camps.add(campaigns.save(c));
        }

        String[] names = {"Priya Raman", "Anita Desai", "Kavya Nair", "Sneha Iyer", "Divya Menon", "Lakshmi Narayanan", "Pooja Sharma",
            "Ritu Agarwal", "Nandini Rao", "Swathi Reddy", "Deepa Krishnan", "Aarthi Subramanian", "Fatima Khan", "Shalini Gupta",
            "Meenakshi Pillai", "Revathi Kumar", "Harini Venkat", "Tanvi Mehta", "Janani Ravi", "Sowmya Bhat", "Isha Kapoor",
            "Bhavana Joshi", "Uma Maheswari", "Radhika Das", "Nisha Thomas", "Vidya Shankar", "Ayesha Siddiqui", "Gayathri Mohan"};
        String[] statuses = {"New", "New", "New", "Contacted", "Contacted", "Qualified", "Qualified", "Converted", "Converted", "Converted", "Lost"};
        // Campaigns 0-4 are live or past and generate most leads; the upcoming one (index 5) has none yet.
        Random r = new Random(42);
        for (String name : names) {
            Campaign c = camps.get(r.nextInt(5));
            String status = statuses[r.nextInt(statuses.length)];
            boolean open = !status.equals("Converted") && !status.equals("Lost");
            Lead l = new Lead();
            l.setName(name);
            l.setEmail(name.toLowerCase().replace(" ", ".") + "@mail.com");
            l.setPhone("9" + (800000000 + r.nextInt(199999999)));
            l.setSource(c.getChannel().split(" ")[0]);
            l.setCampaignId(c.getId());
            l.setStatus(status);
            l.setFollowUpDate(open ? t.plusDays(r.nextInt(10) - 3) : t.minusDays(1 + r.nextInt(25)));
            l.setBusinessId(b.getId());
            leads.save(l);
        }
        System.out.println(">>> Demo data created. Sign in with " + EMAIL + " / demo1234");
    }
}
