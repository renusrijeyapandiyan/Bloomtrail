package CampaignTracker.service;

import CampaignTracker.entity.Campaign;
import CampaignTracker.entity.Lead;
import CampaignTracker.repository.CampaignRepository;
import CampaignTracker.repository.LeadRepository;
import CampaignTracker.security.AuthContext;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Random;

/** Fills an account with six months of realistic activity for a clothing boutique (for demos and screenshots). */
@Service
public class DemoDataService {
    private final LeadRepository leads;
    private final CampaignRepository campaigns;
    public DemoDataService(LeadRepository leads, CampaignRepository campaigns) { this.leads = leads; this.campaigns = campaigns; }

    // name, channel, budget, start offset (days), end offset, main lead source, number of leads
    private static final String[][] CAMPAIGNS = {
        {"Diwali Festive Collection", "Instagram", "35000", "-170", "-140", "Instagram", "12"},
        {"Wedding Season Lehenga Show", "Facebook Ads", "42000", "-135", "-85", "Facebook", "16"},
        {"Pongal Special Offer", "WhatsApp", "6000", "-80", "-60", "WhatsApp", "8"},
        {"Google Local Search - Sarees", "Google Ads", "28000", "-150", "45", "Google", "18"},
        {"Refer a Friend Rewards", "Referral", "8000", "-120", "-10", "Referral", "10"},
        {"Summer Linen Launch", "Instagram", "18000", "-45", "-5", "Instagram", "12"},
        {"Store Anniversary Week", "In-store", "12000", "-25", "15", "Walk-in", "8"},
        {"Back-to-School Kids Wear", "Facebook Ads", "15000", "-10", "35", "Facebook", "8"}};
    private static final String[] SOURCES = {"Facebook", "Instagram", "Google", "WhatsApp", "Referral", "Walk-in"};
    private static final String[][] INTERESTS = { // product, min price, max price (INR)
        {"Silk Saree", "8000", "32000"}, {"Bridal Lehenga", "25000", "85000"}, {"Kurti Set", "1500", "5500"}, {"Anarkali Suit", "4000", "12000"},
        {"Linen Shirt", "1800", "4200"}, {"Kids Festive Wear", "1200", "4500"}, {"Denim Jacket", "2500", "5500"}, {"Handloom Dupatta", "900", "3200"}};
    private static final String[] FIRST = {"Priya", "Arjun", "Meera", "Karthik", "Divya", "Rahul", "Nisha", "Suresh", "Kavya", "Vikram", "Anita", "Rohan", "Lakshmi", "Aditya",
        "Sneha", "Manoj", "Pooja", "Harish", "Deepa", "Naveen", "Swathi", "Ganesh", "Revathi", "Imran", "Fatima", "Sarah", "Daniel", "Emma"};
    private static final String[] LAST = {"Raman", "Patel", "Nair", "Iyer", "Krishnan", "Sharma", "Kumar", "Menon", "Rao", "Joseph", "Reddy", "Subramanian", "Khan", "Pillai", "Das"};

    @Transactional
    public Map<String, Integer> seed(boolean reset) {
        Long bid = AuthContext.businessId();
        if (reset) { leads.deleteByBusinessId(bid); campaigns.deleteByBusinessId(bid); }
        else if (!campaigns.findByBusinessIdOrderByIdDesc(bid).isEmpty() || !leads.search(bid, null, null).isEmpty())
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Demo data can only be loaded into an empty account");

        LocalDate today = LocalDate.now();
        Random rnd = new Random(42);
        List<Lead> all = new ArrayList<>();
        for (String[] c : CAMPAIGNS) {
            Campaign camp = new Campaign();
            camp.setName(c[0]); camp.setChannel(c[1]); camp.setBudget(Double.valueOf(c[2]));
            camp.setStartDate(today.plusDays(Long.parseLong(c[3]))); camp.setEndDate(today.plusDays(Long.parseLong(c[4]))); camp.setBusinessId(bid);
            camp = campaigns.save(camp);

            int from = Math.max(Integer.parseInt(c[3]), -178), to = Math.min(Integer.parseInt(c[4]), 0);
            for (int n = 0; n < Integer.parseInt(c[6]); n++) {
                int day = from + rnd.nextInt(to - from + 1);
                String[] item = INTERESTS[rnd.nextInt(INTERESTS.length)];
                String first = FIRST[rnd.nextInt(FIRST.length)], last = LAST[rnd.nextInt(LAST.length)];
                String status = statusFor(-day, rnd.nextDouble());
                boolean open = status.equals("New") || status.equals("Contacted") || status.equals("Qualified");
                double lo = Double.parseDouble(item[1]), hi = Double.parseDouble(item[2]);

                Lead l = new Lead();
                l.setName(first + " " + last);
                l.setEmail((first + "." + last + (all.size() + 1) + "@example.com").toLowerCase());
                l.setPhone("98" + (100 + rnd.nextInt(900)) + " " + (10000 + rnd.nextInt(90000)));
                l.setSource(rnd.nextInt(10) < 8 ? c[5] : SOURCES[rnd.nextInt(SOURCES.length)]);
                l.setCampaignId(camp.getId());
                l.setStatus(status);
                l.setInterest(item[0]);
                l.setDealValue((double) (Math.round((lo + rnd.nextDouble() * (hi - lo)) / 100.0) * 100));
                l.setNotes(note(status, item[0], rnd));
                l.setCreatedAt(today.plusDays(day));
                l.setFollowUpDate(open ? today.plusDays(rnd.nextInt(13) - 4) : null);
                l.setBusinessId(bid);
                all.add(l);
            }
        }
        all.sort(Comparator.comparing(Lead::getCreatedAt)); // so the newest enquiries get the highest ids
        leads.saveAll(all);
        return Map.of("campaigns", CAMPAIGNS.length, "leads", all.size());
    }

    private String statusFor(int age, double r) {
        if (age < 6) return r < 0.6 ? "New" : "Contacted";
        if (age < 25) return r < 0.2 ? "Converted" : r < 0.3 ? "Lost" : r < 0.55 ? "Qualified" : r < 0.85 ? "Contacted" : "New";
        return r < 0.34 ? "Converted" : r < 0.52 ? "Lost" : r < 0.64 ? "Qualified" : r < 0.8 ? "Contacted" : "New";
    }

    private String note(String status, String item, Random rnd) {
        String[] v = switch (status) {
            case "New" -> new String[]{"Enquired about " + item + " on first message. Asked for the price list.", "Saw our post and wants details on " + item + "."};
            case "Contacted" -> new String[]{"Called and shared the catalogue on WhatsApp. Waiting for a reply.", "Sent photos of " + item + ". Will decide after discussing at home."};
            case "Qualified" -> new String[]{"Needs " + item + " for an upcoming function. Budget confirmed.", "Visited the store, tried " + item + ". Asked for a small discount."};
            case "Converted" -> new String[]{"Purchased " + item + ". Happy with the fit and may refer friends.", "Paid in full for " + item + ". Added to the loyalty club."};
            default -> new String[]{"Found a cheaper option elsewhere.", "Not interested right now. Try again next season."};
        };
        return v[rnd.nextInt(v.length)];
    }
}
